import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

export const sweetAlert = {
  // --- ALERTAS BÁSICAS ---
  info({ title = '', text = '' }) {
    return Swal.fire({
      title,
      text,
      icon: 'info',
      showConfirmButton: true,
      confirmButtonText: 'Entendido',
    })
  },

  success({ title = '', text = '' }) {
    return Swal.fire({
      title,
      text,
      icon: 'success',
      showConfirmButton: true,
      confirmButtonText: 'Entendido',
    })
  },

  warning({ title = '', text = '' }) {
    return Swal.fire({
      title,
      text,
      icon: 'warning',
      showConfirmButton: true,
      confirmButtonText: 'Entendido',
    })
  },

  error({ title = '', text = '' }) {
    return Swal.fire({
      title,
      text,
      icon: 'error',
      showConfirmButton: true,
      confirmButtonText: 'Entendido',
    })
  },

  timed({ title = '', text = '', html = '', icon = 'info', timer = 2000 }) {
    return Swal.fire({
      title,
      icon,
      timer,
      timerProgressBar: true,
      showConfirmButton: false,
      ...(html ? { html } : { text }),
    })
  },

  async alertConfirm({ title = '', text = '', onConfirm, icon = 'question' }) {
    const result = await Swal.fire({
      title,
      text,
      icon,
      showCancelButton: true,
      confirmButtonText: 'Sí',
      cancelButtonText: 'Cancelar',
    })

    if (result.isConfirmed && typeof onConfirm === 'function') {
      await onConfirm()
    }

    return result.isConfirmed
  },

  // --- ERRORES TÉCNICOS FRECUENTES ---
  errorSinConexion() {
    return this.error({
      title: 'Sin conexión',
      text: 'No tienes conexión a internet. Por favor revisa tu red.',
    })
  },

  vuelveConexion() {
    return this.success({
      title: '¡Conexión restablecida!',
      text: 'Tu conexión a internet ha vuelto.',
    })
  },

  errorServidorCaido() {
    return this.error({
      title: 'Servidor no disponible',
      text: 'No pudimos comunicarnos con el servidor. Intenta nuevamente en unos minutos.',
    })
  },

  errorSesionExpirada() {
    return this.error({
      title: 'Sesión expirada',
      text: 'Tu sesión ha expirado o no tienes permisos. Vuelve a iniciar sesión.',
    })
  },

  errorAccesoDenegado() {
    return this.error({
      title: 'Acceso denegado',
      text: 'No tienes permisos para realizar esta acción.',
    })
  },

  errorDatosInvalidos() {
    return this.error({
      title: 'Datos inválidos',
      text: 'Hubo un problema con los datos enviados. Revisa la información e intenta de nuevo.',
    })
  },

  errorDemasiadasSolicitudes() {
    return this.error({
      title: 'Demasiadas peticiones',
      text: 'Has realizado demasiadas solicitudes. Por favor, espera un momento e intenta nuevamente.',
    })
  },

  errorErrorInterno() {
    return this.error({
      title: 'Error en el sistema',
      text: 'Ocurrió un error interno. Intenta nuevamente o contacta a soporte.',
    })
  },

  errorSolicitudInvalida({ metodo = 'solicitud', backendMessage = '' } = {}) {
    let texto = 'No pudimos procesar la solicitud. Intenta nuevamente.'
    if (metodo === 'POST') texto = backendMessage || 'No pudimos completar el envío de datos. Intenta nuevamente.'
    if (metodo === 'GET') texto = 'No pudimos cargar la información. Intenta nuevamente.'
    if (metodo === 'PUT') texto = 'No pudimos actualizar la información. Intenta nuevamente.'
    if (metodo === 'DELETE') texto = 'No pudimos eliminar la información. Intenta nuevamente.'

    return this.error({
      title: 'Algo salió mal',
      text: texto,
    })
  },

  errorDesconocido() {
    return this.error({
      title: 'Error desconocido',
      text: 'Ocurrió un problema inesperado.',
    })
  },

  errorTiempoFuera() {
    return this.error({
      title: 'Tiempo de espera agotado',
      text: 'El servidor está tardando mucho en responder. Intenta de nuevo en unos minutos.',
    })
  },

  // --- ALERTAS NO CRÍTICAS ---
  alertaNavegadorNoSoportado() {
    return this.error({
      title: 'Navegador no soportado',
      text: 'Estás usando un navegador antiguo o no soportado. Algunas funciones pueden no funcionar correctamente.',
    })
  },

  // --- MANEJADOR DE ERRORES AXIOS ---
  handleAxiosError(error) {
    if (!navigator.onLine) {
      this.errorSinConexion()
      return
    }

    // Detectar el método HTTP (GET, POST, etc)
    const metodo = error.config?.method ? error.config.method.toUpperCase() : 'solicitud'
    const backendMessage = error.response.data?.message

    if (error.response) {
      const status = error.response.status
      if (status === 401) return this.errorSesionExpirada()
      if (status === 403) return this.errorAccesoDenegado()
      if (status === 422) return this.errorDatosInvalidos()
      if (status === 429) return this.errorDemasiadasSolicitudes()
      if (status === 500) return this.errorErrorInterno()
      if (status === 400 || status === 404) return this.errorSolicitudInvalida({ metodo, backendMessage })
      if (status === 408) return this.errorTiempoFuera()

      // Otros errores HTTP, usa mensaje si lo trae:
      return this.error({
        title: `Error ${status}`,
        text: error.response.data?.message || 'Ocurrió un error inesperado.',
      })
    } else if (error.request) {
      // No hay respuesta del servidor (posible caída)
      return this.errorServidorCaido()
    } else {
      // Error JS desconocido
      return this.errorDesconocido()
    }
  },
}

// --- EVENTOS GLOBALES ---
window.addEventListener('offline', () => {
  sweetAlert.errorSinConexion()
})

window.addEventListener('online', () => {
  // Si el navegador soporta la API de conexión
  if ('connection' in navigator) {
    const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection

    if (c.effectiveType === '2g' || c.effectiveType === 'slow-2g') {
      sweetAlert.warning({
        title: 'Red inestable',
        text: '¡Conexión restablecida, pero la red es muy lenta o inestable!',
      })
    } else if (c.downlink && c.downlink < 1) {
      sweetAlert.warning({
        title: 'Red lenta',
        text: '¡Conexión restablecida, pero la velocidad es muy baja!',
      })
    } else if (c.rtt && c.rtt > 500) {
      sweetAlert.warning({
        title: 'Red con alta latencia',
        text: '¡Conexión restablecida, pero la latencia es alta! La app puede ir lenta.',
      })
    } else {
      sweetAlert.vuelveConexion()
    }
  } else {
    sweetAlert.vuelveConexion()
  }
})

function detectarNavegadorNoSoportado() {
  const ua = window.navigator.userAgent
  const isIE = ua.indexOf('MSIE ') > -1 || ua.indexOf('Trident/') > -1
  const isOldEdge = ua.indexOf('Edge/') > -1
  const isSuperAntiguo = !window.fetch || !window.Promise || !('flex' in document.body.style)
  return isIE || isOldEdge || isSuperAntiguo
}

if (detectarNavegadorNoSoportado()) {
  sweetAlert.alertaNavegadorNoSoportado()
}
