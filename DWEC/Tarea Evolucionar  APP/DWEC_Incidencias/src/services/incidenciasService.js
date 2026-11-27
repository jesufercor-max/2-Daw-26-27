import { api } from './api.js';

export const IncidenciasService = {
  // GET con filtros combinados (q, estado, categoria) y AbortController
  async listar({ query = '', estado = '', categoria = '' } = {}, signal) {
    const params = {};
    if (estado) params.estado = estado;
    if (categoria) params.categoria = categoria;

    // Enviamos ?q= en la URL para trazabilidad en Network y kompatibilidad con json-server 0.17,
    // pero si json-server 1+ devuelve vacío por no tener campo "q", consultamos con los filtros base.
    const paramsRed = { ...params };
    if (query) paramsRed.q = query;

    let { data } = await api.get('/incidencias', { params: paramsRed, signal });

    // Compatibilidad con JSON Server 1+ (que trata ?q= como campo literal y devuelve [])
    if (query && data.length === 0) {
      const resBase = await api.get('/incidencias', { params, signal });
      const texto = query.toLowerCase();
      data = resBase.data.filter(
        (inc) =>
          inc.titulo.toLowerCase().includes(texto) ||
          inc.categoria.toLowerCase().includes(texto)
      );
    }

    return data;
  },

  // GET de todas las incidencias (para métricas globales)
  async listarTodas() {
    const { data } = await api.get('/incidencias');
    return data;
  },

  // GET del segundo endpoint opcional (estado del sistema)
  async obtenerEstadoSistema() {
    const { data } = await api.get('/estadoSistema');
    return data;
  },

  // POST alta de incidencia
  async crear(formData) {
    const datos = {
      titulo: formData.get('titulo'),
      categoria: formData.get('categoria'),
      prioridad: formData.get('prioridad') || 'Media',
      estado: 'abierta',
      destacada: false,
      adjunto: formData.get('archivo')?.name || null
    };

    const { data } = await api.post('/incidencias', datos);
    return data;
  },

  // PATCH genérico para actualización parcial (estado, prioridad, destacada)
  async actualizarParcial(id, cambios) {
    const { data } = await api.patch(`/incidencias/${id}`, cambios);
    return data;
  },

  // DELETE eliminar incidencia
  async eliminar(id) {
    await api.delete(`/incidencias/${id}`);
    return true;
  }
};
