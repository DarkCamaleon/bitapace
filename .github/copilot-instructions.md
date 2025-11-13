# Instrucciones rápidas para agentes AI — componentes-vue

Objetivo: permitir a un agente ser productivo inmediatamente en este repo Vue 3 + Vite + PrimeVue.

- Run / build
  - Instalar: `npm install`
  - Dev server: `npm run dev` (Vite)
  - Build producción: `npm run build`
  - Variables: usa `VITE_API_URL` en `.env` para la API.

- Arquitectura y flujo de datos (big picture)
  - Frontend Vue 3 + Vite, UI con PrimeVue y Tailwind.
  - `src/main.js` registra PrimeVue y componentes globales (Card, Button, Form, Select, etc.).
  - Peticiones HTTP con `src/composable/axios_instance.js` (axios instance) y helpers:
    - `executeAxios(url, config)` (usa useAxios) devuelve `{ message }` computado.
    - `apiRequest({url, method, params, data})` reenvía la respuesta `response.data`.
  - Interceptores axios centralizados en `axios_instance.js`: manejo de errores y `sweetAlert` para mostrar notificaciones globales. Evita duplicar mensajes en componentes.

- Convenciones y patrones importantes
  - Composable pattern: utilidades en `src/composable/` (ej: `use_axios.js`, `use_initials.js`).
  - Refs y reactividad: los componentes esperan `ref([])` (arrays) o `ref(null)`. Evitar `undefined` en refs para prevenir errores `.push`.
  - Dialogs / modals: patrón `internalVisible` con `defineProps({visible})` y `defineEmits(['update:visible'])` + computed getter/setter.
  - PrimeVue: los `Card` usan slots `#title`, `#content`, `#footer` — sigue este patrón para consistencia visual.

- Integración de datos / API
  - Preferir `executeAxios('Ruta', { method:'GET' })` en componentes que usan `useAxios` (retorna estado de carga). Si necesitas el raw payload, usa `apiRequest`.
  - `axios_instance` usa `VITE_API_URL` y contiene interceptores: POST exitoso dispara `sweetAlert.success`.

- Errores frecuentes detectados en el repo
  - No inicializar `ref([])` provoca `Cannot read properties of undefined (reading 'push')` en `addUser`.
  - Algunos componentes usaban `optionValue` en selects y luego combinaban objetos; prefiere pasar el objeto completo o usar consistencia con `optionValue`.

- Archivos clave a revisar (entrada rápida)
  - `src/main.js` — configuración PrimeVue y componentes globales.
  - `src/composable/axios_instance.js` — configuración axios, interceptores y `apiRequest`.
  - `src/composable/use_axios.js` — wrapper `executeAxios` (retorna `message`).
  - `src/view/*` — vistas donde se consumen APIs (ej. `instituciones/DialogCursoDetalle.vue`, `cursos/agregar_miembros/FormAddMembers.vue`).
  - `src/components` — componentes reutilizables (SelectGeneralidades, DataTableComponent, etc.).

- Cómo agregar un nuevo endpoint (ejemplo)
  - Si quieres mostrar datos en un componente: importar `executeAxios` y usarlo en `onMounted` o en un `watch`.
    ejemplo:
    ```js
    const { message } = await executeAxios('Ruta/Endpoint', { method: 'GET', params: { id } })
    items.value = message || []
    ```
  - Si necesitas hacer POST y procesar el payload devuelto: usar `apiRequest({ url:'Ruta', method:'POST', data })`.

- Recomendaciones para agentes que generen código
  - Mantén la consistencia con Tailwind + PrimeVue; usa los slots de PrimeVue cuando trabajes con `Card`/`Dialog`.
  - Revisa `axios_instance` antes de duplicar manejo de errores/alertas.
  - Antes de modificar un `ref`, comprueba su valor inicial y usa `ref([])` o `ref(null)` según corresponda.
  - Para cambios UI grandes, busca `main.js` (componentes globales) y `assets/style/main.css`.

Si algo no queda claro (por ejemplo nombres exactos de campos en el backend), pide un ejemplo JSON de respuesta de la API y adaptaré el código. ¿Quieres que incluya patrones de pruebas o scripts adicionales? 
