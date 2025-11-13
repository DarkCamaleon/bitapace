import axios from 'axios'
import { sweetAlert } from './sweet_alert'

// Instancia compartida
export const instance = axios.create({
  // desabilita el cache de axios
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    // 'content-type': 'application/x-www-form-urlencoded',
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache, no-store, must-revalidate',
  },
})

export const uploadInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'multipart/form-data' },
})

instance.interceptors.request.use(
  function (config) {
    // Loader unap
    return config
  },
  function (error) {
    // Error de la petición
    sweetAlert.handleAxiosError(error)
    return Promise.reject(error)
  },
)

instance.interceptors.response.use(
  function (response) {
    // Cualquier código de estado que este dentro del rango de 2xx causa la ejecución de esta función
    // Haz algo con los datos de la respuesta

    const method = response.config?.method ? response.config.method.toUpperCase() : 'solicitud'
    if (method === 'POST') sweetAlert.success({ title: 'Insertado Correctamente', text: response.data?.message })
    if (method === 'PUT') sweetAlert.success({ title: 'Éxito', text: response.data?.message })

    return response
  },
  function (error) {
    // Cualquier código de estado que este fuera del rango de 2xx causa la ejecución de esta función
    // Haz algo con el error
    sweetAlert.handleAxiosError(error)
    return Promise.reject(error)
  },
)
