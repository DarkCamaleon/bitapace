import { ref } from 'vue'
import { defineStore } from 'pinia'
import { instance } from '@/composable/axios_instance'

export const useCursosStore = defineStore('cursos', () => {
  const lista = ref([])
  const errorEstado = ref(false)
  const errorConsulta = ref()
  const miembros = ref([])
  const miembrosDisponibles = ref([])

  async function cargarCursos(force = false, id) {
    if (force || lista.value.length === 0) {
      await recargarCursos(id)
    }
  }
  async function recargarCursos(idInstitucion) {
    try {
      const response = await instance('Instituciones/Cursos/', { method: 'GET', params: { institucion: parseInt(idInstitucion) } })
      lista.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function insertarCursos(json) {
    try {
      await instance('Cursos/', { method: 'POST', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  async function actualizarCurso(json) {
    try {
      await instance('Cursos/', { method: 'PUT', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  async function eliminarCurso(idCurso) {
    try {
      await instance('Cursos/Eliminar', { method: 'PUT', data: { curso: parseInt(idCurso) } })
    } catch (error) {
      console.log(error)
    }
  }

  async function miembrosCurso(idCurso) {
    try {
      const response = await instance('/Cursos/Miembro', { method: 'GET', params: { curso: parseInt(idCurso) } })
      miembros.value = response.data?.message || []
    } catch (error) {
      miembros.value = []
      errorEstado.value = true
      errorConsulta.value = error
    }
  }

  async function agregarMiembros(json) {
    try {
      await instance('Cursos/Miembro', { method: 'POST', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  async function eliminarMiembro(idMiembro) {
    try {
      await instance('Cursos/Miembro/Eliminar', { method: 'PUT', data: { miembro: parseInt(idMiembro) } })
    } catch (error) {
      console.log(error)
    }
  }

  async function miembrosAgregables(idCurso, idInstitucion) {
    try {
      const response = await instance('Cursos/Agregables/', { method: 'GET', params: { institucion: parseInt(idInstitucion), curso: parseInt(idCurso) } })
      miembrosDisponibles.value = response.data?.message || []
    } catch {}
  }

  return {
    lista,
    errorConsulta,
    errorEstado,
    miembros,
    miembrosDisponibles,
    cargarCursos,
    recargarCursos,
    insertarCursos,
    actualizarCurso,
    eliminarCurso,
    miembrosCurso,
    agregarMiembros,
    eliminarMiembro,
    miembrosAgregables,
  }
})
