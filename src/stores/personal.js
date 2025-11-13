import { ref } from 'vue'
import { defineStore } from 'pinia'
import { instance } from '@/composable/axios_instance'

export const usePersonalStore = defineStore('personal', () => {
  const estado = ref('idle') // idle, loading, ready, error
  const datosPerfil = ref([])
  const datosUsuario = ref([])
  const datosContactos = ref([])
  const datosInstitucion = ref([])

  async function refrescarUsuario(idUsuario) {
    estado.value = 'loading'
    try {
      await Promise.all([informacionDatosUsuario(idUsuario), informacionPerfil(idUsuario), informacionInstitucion(idUsuario), informacionContactos(idUsuario)])

      estado.value = 'ready'
    } catch (error) {
      console.error(error)
      estado.value = 'error'
    }
  }

  async function informacionDatosUsuario(idUsuario) {
    try {
      const response = await instance('Usuarios/', { method: 'GET', params: { id: parseInt(idUsuario) } })
      datosUsuario.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function informacionPerfil(idUsuario) {
    try {
      const response = await instance('Roles/Usuario', { method: 'GET', params: { usuario: parseInt(idUsuario) } })
      datosPerfil.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function informacionInstitucion(idUsuario) {
    try {
      const response = await instance('Instituciones/Usuario', { method: 'GET', params: { usuario: parseInt(idUsuario) } })
      datosInstitucion.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function informacionContactos(idUsuario) {
    try {
      const response = await instance('Usuarios/Contactos', { method: 'GET', params: { usuario: parseInt(idUsuario) } })
      datosContactos.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function actualizarDatosUsuario(json) {
    try {
      await instance('Usuarios/', { method: 'PUT', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  return {
    estado,
    datosPerfil,
    datosUsuario,
    datosContactos,
    datosInstitucion,
    refrescarUsuario,
    informacionPerfil,
    informacionContactos,
    actualizarDatosUsuario,
    informacionInstitucion,
    informacionDatosUsuario,
  }
})
