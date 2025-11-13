import { ref } from 'vue'
import { defineStore } from 'pinia'
import { instance } from '@/composable/axios_instance'
import { uploadInstance } from '@/composable/axios_instance'

export const useActividadesStore = defineStore('actividades', () => {
  const estado = ref()
  const actividad = ref({})
  const actividades = ref([])
  const actividadesxCurso = ref([])
  const actividadArchivos = ref()
  const indicadoresAct = ref([])

  async function crearActividad(json) {
    try {
      await instance('Actividades/', { method: 'POST', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  async function llamarActividadesVigentes() {
    try {
      const response = await instance('Actividades/', { method: 'GET' })
      actividades.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function actividadesPorCurso(idCurso) {
    estado.value = 'cargando'
    try {
      const response = await instance('Actividades/Curso', { method: 'GET', params: { curso: parseInt(idCurso) } })
      actividadesxCurso.value = response.data?.message || []
      estado.value = 'terminado'
    } catch (error) {
      console.log(error)
    }
  }

  async function detalleActividad(idActividad) {
    estado.value = 'cargando'
    try {
      const response = await instance('Actividades/Detalle', { method: 'GET', params: { actividad: parseInt(idActividad) } })
      const data = response.data?.message || []
      actividad.value = Array.isArray(data) ? data[0] || {} : data
      estado.value = 'terminado'
    } catch (error) {
      console.log(error)
    }
  }

  async function actividadesArchivos(idActividad) {
    try {
      const response = await uploadInstance('Actividades/Archivos', { method: 'GET', params: { actividad: parseInt(idActividad) } })
    } catch (error) {}
  }

  async function actualizarActividad(json) {
    try {
      await instance('Actividades/', { method: 'PUT', data: json })
      actividades.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function insertarIndicador(json) {
    try {
      await instance('Actividades/Indicadores', { method: 'POST', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  async function indicadoresActividad(idActividad) {
    try {
      indicadoresAct.value = []
      const response = await instance('Actividades/Indicadores', { method: 'GET', params: { actividad: parseInt(idActividad) } })
      indicadoresAct.value = response.data?.message || []
    } catch (error) {}
  }

  return {
    estado,
    actividad,
    actividades,
    indicadoresAct,
    actividadesxCurso,
    actividadArchivos,
    crearActividad,
    actualizarActividad,
    detalleActividad,
    actividadesPorCurso,
    llamarActividadesVigentes,
    actividadesArchivos,
    insertarIndicador,
    indicadoresActividad,
  }
})
