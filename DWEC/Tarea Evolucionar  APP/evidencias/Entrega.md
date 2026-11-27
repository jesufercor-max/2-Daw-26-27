# Proyecto Final DWEC — Gestor de Incidencias (2º DAW)

**Ampliación Profesional: Axios, Seguridad JWT, Concurrencia y Patrones UX**

---

## 1. Arquitectura y Decisiones Técnicas

* **Arquitectura Modular (Módulos ES nativos):** Separación estricta de responsabilidades entre la capa de servicios (`src/services/api.js` y `src/services/incidenciasService.js`, sin referencias al DOM), la capa de presentación (`src/ui/renderIncidencias.js`) y el orquestador (`src/main.js`).
* **Instancia Centralizada de Axios e Interceptores JWT (`src/services/api.js`):**
  * Librería Axios cargada localmente (`src/axios.min.js`) para garantizar la ejecución autónoma sin `node_modules` ni bloqueos de red.
  * Instancia configurada con `baseURL: 'http://localhost:3000'` y `timeout: 5000`.
  * **Interceptor de petición:** Lee el token JWT almacenado en `sessionStorage` / `localStorage` e inyecta automáticamente la cabecera `Authorization: Bearer <token>` en cada petición saliente.
  * **Interceptor de respuesta:** Intercepta respuestas con estado `401 Unauthorized`, elimina el token caducado y redirige automáticamente a `login.html`.
* **Filtrado Combinado, Debounce y Cancelación (`AbortController`):**
  * Filtrado combinado por `estado`, `categoria` y texto libre usando `params` de Axios.
  * Buscador protegido con **Debounce (350 ms)** y cancelación de peticiones anteriores en vuelo mediante `AbortController`, capturando e ignorando `ERR_CANCELED` sin generar errores no controlados en consola.
* **Actualización Parcial (`PATCH`) con Optimistic UI y Rollback:**
  * Modificación instantánea de prioridad (`Baja`, `Media`, `Alta`) y estado destacado en el DOM al interactuar con cada tarjeta, con respaldo del estado previo (`structuredClone`) para revertir cambios (*rollback*) y notificar al usuario si falla la petición al servidor.
* **Concurrencia Tolerante a Fallos y Exportación Dinámica:**
  * Carga en paralelo del panel de métricas superiores y del endpoint secundario `/estadoSistema` mediante `Promise.allSettled()`.
  * Exportación del listado filtrado actual a formato `.csv` generando un objeto `Blob`, creando su URL temporal con `URL.createObjectURL()` y liberando memoria inmediatamente después con `URL.revokeObjectURL()`.
* **Gestión de los 4 Estados de Vista:** Control explícito de **Loading** (*skeletons* animados), **Success**, **Empty** y **Error** (con botón de reintento operativo).

---

## 2. Evidencias de Depuración (DevTools — Pestaña Network)

### Captura 1: Inyección automática de cabecera `Authorization: Bearer`
Petición saliente hacia `/incidencias` verificada en *Network -> Headers -> Request Headers*, donde se comprueba que el interceptor de petición añade el token JWT de sesión:

![Cabecera Authorization Bearer](Authorization-Bearer.png)

---

### Captura 2: Cancelación de peticiones en vuelo (`canceled`) con Debounce + `AbortController`
Secuencia de peticiones en *Network (Fetch/XHR)* al escribir rápido en el buscador: la petición anterior queda abortada (`canceled`) automáticamente al dispararse la nueva búsqueda tras el *Debounce* de 350 ms:

![Petición cancelada en Network](<Cancelación de peticiones.png>)

---

## 3. Instrucciones de Arranque

1. Arrancar la API simulada desde la raíz de `DWEC_Incidencias/`:
   ```bash
   npx json-server db.json --port 3000
   ```
2. Abrir `index.html` mediante un servidor local (por ejemplo, *Live Server* en VS Code).
