import { ref } from 'vue'
import { defineStore } from 'pinia'
import { instance } from '@/composable/axios_instance'

export const useAsistenciasStore = defineStore('asistencia', () => {
  const estado = ref()
  const asistencia = ref()
  async function registrarAsistencia(json) {
    try {
      await instance('Asistencia/', { method: 'POST', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  async function asistenciaActividad(idActividad) {
    try {
      asistencia.value = []
      const response = await instance('Asistencia/Actividad', { method: 'GET', params: { actividad: parseInt(idActividad) } })
      asistencia.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  return {
    estado,
    asistencia,
    registrarAsistencia,
    asistenciaActividad,
  }
})
