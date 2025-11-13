import { defineStore } from 'pinia'
import { ref } from 'vue'
import { instance } from '@/composable/axios_instance'

export const useUsuariosStore = defineStore('funciones', () => {
  const lista = ref([])

  async function cargarUsuarios(force = false) {
    if (force || lista.value.length === 0) {
      await recargarUsuarios()
    }
  }

  async function recargarUsuarios() {
    try {
      const response = await instance('Usuarios/Nombres', { method: 'GET' })
      lista.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function insertarUsuario(json) {
    try {
      const response = await instance('Usuarios/', { method: 'POST', data: json })
      await cargarUsuarios(true)
      console.log('Se hizo la consulta en el store')
    } catch (errro) {}
  }

  return {
    lista,
    cargarUsuarios,
    recargarUsuarios,
    insertarUsuario,
  }
})
