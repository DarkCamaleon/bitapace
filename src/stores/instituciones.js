import { defineStore } from 'pinia'
import { ref } from 'vue'
import { instance } from '@/composable/axios_instance'

export const useInstitucionesStore = defineStore('instituciones', () => {
  const lista = ref([])
  const miembros = ref([])

  async function cargarInstituciones(force = false) {
    if (force || lista.value.length === 0) {
      await recargarInstituciones()
    }
  }

  async function recargarInstituciones() {
    try {
      const response = await instance('Instituciones/', { method: 'GET' })
      lista.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function insertarInstitucion(json) {
    try {
      await instance('Instituciones/', { method: 'POST', data: json })
      await cargarInstituciones(true)
    } catch (error) {}
  }

  async function actualizarInstitucion(json) {
    try {
      await instance('Instituciones/', { method: 'PUT', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  async function cambiarEstado(json) {
    try {
      await instance('Instituciones/Estado', { method: 'PUT', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  async function miembrosInstitucion(idInstitucion) {
    try {
      const response = await instance('Instituciones/Usuarios', { method: 'GET', params: { institucion: parseInt(idInstitucion) } })
      miembros.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  return {
    lista,
    miembros,
    cargarInstituciones,
    recargarInstituciones,
    insertarInstitucion,
    actualizarInstitucion,
    cambiarEstado,
    miembrosInstitucion,
  }
})
