import { IncidenciasService } from './services/incidenciasService.js';
import { pintarIncidencias, pintarLoading, pintarError, pintarMetricas } from './ui/renderIncidencias.js';

// Si no hay token previo, inicializamos uno de prueba para que todas las peticiones lleven Bearer
if (!sessionStorage.getItem('jwt_token') && !localStorage.getItem('jwt_token')) {
  sessionStorage.setItem('jwt_token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiMmRhdyJ9.tokenDemo');
}

const grid = document.querySelector('#grid');
const form = document.querySelector('#formIncidencia');
const btnCrear = document.querySelector('#btnCrear');
const inputBuscar = document.querySelector('#inputBuscar');
const filtroEstado = document.querySelector('#filtroEstado');
const filtroCategoria = document.querySelector('#filtroCategoria');
const btnExportar = document.querySelector('#btnExportar');
const btnSimular401 = document.querySelector('#btnSimular401');
const toast = document.querySelector('#toast');

let controladorBusqueda = null;
let incidenciasActuales = [];

function mostrarAviso(mensaje) {
  toast.textContent = mensaje;
  toast.style.display = 'block';
  setTimeout(() => { toast.style.display = 'none'; }, 3500);
}

// Debounce exacto de 350 ms
function debounce(fn, espera = 350) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), espera);
  };
}

// Carga paralela tolerante a fallos con Promise.allSettled()
async function actualizarMetricas() {
  const [resIncidencias, resSistema] = await Promise.allSettled([
    IncidenciasService.listarTodas(),
    IncidenciasService.obtenerEstadoSistema()
  ]);

  let total = '-', abiertas = '-', cerradas = '-';
  if (resIncidencias.status === 'fulfilled') {
    const lista = resIncidencias.value;
    total = lista.length;
    abiertas = lista.filter(i => i.estado === 'abierta').length;
    cerradas = lista.filter(i => i.estado === 'cerrada').length;
  }

  const sistemaTexto = resSistema.status === 'fulfilled'
    ? `🟢 ${resSistema.value.servidor}`
    : '🟠 No disponible';

  pintarMetricas({ total, abiertas, cerradas, sistemaTexto });
}

// Carga principal con filtros combinados y cancelación en vuelo
async function cargarYRenderizar() {
  if (controladorBusqueda) {
    controladorBusqueda.abort();
  }
  controladorBusqueda = new AbortController();

  pintarLoading(grid);

  const filtros = {
    query: inputBuscar.value.trim(),
    estado: filtroEstado.value,
    categoria: filtroCategoria.value
  };

  try {
    const datos = await IncidenciasService.listar(filtros, controladorBusqueda.signal);
    incidenciasActuales = datos;
    pintarIncidencias(grid, incidenciasActuales);
  } catch (err) {
    // Axios lanza CanceledError / ERR_CANCELED al abortar con AbortController
    if (window.axios.isCancel(err) || err.name === 'CanceledError' || err.code === 'ERR_CANCELED') {
      return;
    }
    pintarError(grid, err.message || 'No se pudo conectar con el servidor');
  }
}

// 1. Alta de incidencia
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  btnCrear.disabled = true;
  btnCrear.textContent = 'Guardando...';

  try {
    const formData = new FormData(form);
    await IncidenciasService.crear(formData);
    form.reset();
    await Promise.all([cargarYRenderizar(), actualizarMetricas()]);
    mostrarAviso('✅ Incidencia registrada');
  } catch (err) {
    mostrarAviso(`❌ ${err.message}`);
  } finally {
    btnCrear.disabled = false;
    btnCrear.textContent = 'Registrar';
  }
});

// 2. Buscador inteligente (350ms) y selectores de filtro
const buscarConRetraso = debounce(() => cargarYRenderizar(), 350);
inputBuscar.addEventListener('input', buscarConRetraso);
filtroEstado.addEventListener('change', () => cargarYRenderizar());
filtroCategoria.addEventListener('change', () => cargarYRenderizar());

// 3. Delegación de eventos en el grid (Clicks: destacar, cerrar, borrar, reintentar)
grid.addEventListener('click', async (e) => {
  const boton = e.target.closest('button[data-accion]');
  if (!boton) return;

  const { accion, id } = boton.dataset;

  if (accion === 'reintentar') {
    cargarYRenderizar();
    actualizarMetricas();
    return;
  }

  // Optimistic UI + Rollback para Destacar (PATCH)
  if (accion === 'destacar') {
    const copiaPrevia = structuredClone(incidenciasActuales);
    const item = incidenciasActuales.find(i => String(i.id) === String(id));
    if (!item) return;

    const nuevoValor = !item.destacada;
    item.destacada = nuevoValor;
    pintarIncidencias(grid, incidenciasActuales);

    try {
      await IncidenciasService.actualizarParcial(id, { destacada: nuevoValor });
    } catch (err) {
      incidenciasActuales = copiaPrevia;
      pintarIncidencias(grid, incidenciasActuales);
      mostrarAviso('❌ Error al destacar. Se ha revertido el cambio.');
    }
    return;
  }

  if (accion === 'cerrar') {
    try {
      await IncidenciasService.actualizarParcial(id, { estado: 'cerrada' });
      await Promise.all([cargarYRenderizar(), actualizarMetricas()]);
    } catch (err) {
      mostrarAviso(`❌ ${err.message}`);
    }
  }

  if (accion === 'borrar') {
    try {
      await IncidenciasService.eliminar(id);
      await Promise.all([cargarYRenderizar(), actualizarMetricas()]);
      mostrarAviso('🗑️ Incidencia eliminada');
    } catch (err) {
      mostrarAviso(`❌ ${err.message}`);
    }
  }
});

// 4. Delegación de eventos para cambio de Prioridad con Optimistic UI + Rollback (PATCH)
grid.addEventListener('change', async (e) => {
  const select = e.target.closest('select[data-accion="prioridad"]');
  if (!select) return;

  const id = select.dataset.id;
  const nuevaPrioridad = select.value;
  const copiaPrevia = structuredClone(incidenciasActuales);

  const item = incidenciasActuales.find(i => String(i.id) === String(id));
  if (!item) return;

  item.prioridad = nuevaPrioridad;
  pintarIncidencias(grid, incidenciasActuales);

  try {
    await IncidenciasService.actualizarParcial(id, { prioridad: nuevaPrioridad });
    mostrarAviso(`⚡ Prioridad actualizada a ${nuevaPrioridad}`);
  } catch (err) {
    incidenciasActuales = copiaPrevia;
    pintarIncidencias(grid, incidenciasActuales);
    mostrarAviso('❌ No se pudo guardar la prioridad. Cambio revertido.');
  }
});

// 5. Exportación dinámica de informe filtrado con Blob y liberación de memoria
btnExportar.addEventListener('click', () => {
  if (!incidenciasActuales.length) {
    mostrarAviso('⚠️ No hay incidencias filtradas para exportar');
    return;
  }

  const cabeceras = ['ID', 'Titulo', 'Categoria', 'Estado', 'Prioridad', 'Destacada'];
  const filas = incidenciasActuales.map(inc => [
    inc.id,
    `"${inc.titulo.replaceAll('"', '""')}"`,
    inc.categoria,
    inc.estado,
    inc.prioridad || 'Media',
    inc.destacada ? 'Si' : 'No'
  ].join(','));

  const csvContenido = [cabeceras.join(','), ...filas].join('\n');
  const blob = new Blob([csvContenido], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = `informe_incidencias_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();

  URL.revokeObjectURL(url);
  mostrarAviso('📥 Informe CSV descargado');
});

// Botón auxiliar para probar el interceptor 401
btnSimular401.addEventListener('click', () => {
  sessionStorage.removeItem('jwt_token');
  localStorage.removeItem('jwt_token');
  window.location.href = './login.html';
});

// Arranque inicial
cargarYRenderizar();
actualizarMetricas();
