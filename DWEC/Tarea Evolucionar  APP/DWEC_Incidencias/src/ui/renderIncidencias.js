export function pintarLoading(contenedor) {
  contenedor.innerHTML = `
    <div class="skeleton"></div>
    <div class="skeleton"></div>
    <div class="skeleton"></div>
  `;
}

export function pintarError(contenedor, mensaje) {
  contenedor.innerHTML = `
    <div class="estado-msg" style="color: #b91c1c; border-color: #fca5a5;">
      ❌ <strong>Error de conexión:</strong> ${mensaje} <br><br>
      <button data-accion="reintentar">🔄 Reintentar</button>
    </div>
  `;
}

export function pintarMetricas({ total, abiertas, cerradas, sistemaTexto }) {
  document.getElementById('metTotal').textContent = total;
  document.getElementById('metAbiertas').textContent = abiertas;
  document.getElementById('metCerradas').textContent = cerradas;
  document.getElementById('metSistema').textContent = sistemaTexto;
}

export function pintarIncidencias(contenedor, lista) {
  // Estado Empty
  if (!lista.length) {
    contenedor.innerHTML = `
      <div class="estado-msg">
        📭 No se encontraron incidencias con los filtros actuales.
      </div>
    `;
    return;
  }

  // Estado Success
  contenedor.innerHTML = lista.map((inc) => `
    <article class="card ${inc.estado === 'cerrada' ? 'cerrada' : ''} ${inc.destacada ? 'destacada' : ''}" data-id="${inc.id}">
      <div class="card-top">
        <span class="badge">${inc.categoria}</span>
        <button 
          type="button" 
          class="btn-destacar ${inc.destacada ? 'activa' : ''}" 
          data-accion="destacar" 
          data-id="${inc.id}"
          title="Destacar incidencia">
          ${inc.destacada ? '⭐ Destacada' : '☆ Destacar'}
        </button>
      </div>

      <h4>${inc.titulo}</h4>
      <p><small>Estado: <strong>${inc.estado.toUpperCase()}</strong></small></p>
      ${inc.adjunto ? `<p><small>📎 Adjunto: ${inc.adjunto}</small></p>` : ''}

      <div style="margin-top: 8px;">
        <label><small>Prioridad: </small></label>
        <select data-accion="prioridad" data-id="${inc.id}">
          <option value="Baja" ${inc.prioridad === 'Baja' ? 'selected' : ''}>Baja</option>
          <option value="Media" ${(inc.prioridad || 'Media') === 'Media' ? 'selected' : ''}>Media</option>
          <option value="Alta" ${inc.prioridad === 'Alta' ? 'selected' : ''}>Alta</option>
        </select>
      </div>

      <div class="acciones">
        ${inc.estado !== 'cerrada'
          ? `<button type="button" class="btn-cerrar" data-accion="cerrar" data-id="${inc.id}">✔ Cerrar</button>`
          : ''}
        <button type="button" class="btn-borrar" data-accion="borrar" data-id="${inc.id}">🗑️</button>
      </div>
    </article>
  `).join('');
}
