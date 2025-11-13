import { ref } from 'vue'
import { defineStore } from 'pinia'
import { instance } from '@/composable/axios_instance'

export const useContactosStore = defineStore('contactos', () => {
  async function actualizarContacto(json) {
    try {
      await instance('Usuarios/Contactos', { method: 'PUT', data: json })
    } catch (error) {
      console.log(error)
    }
  }

  async function eliminarContactos(idContacto) {
    try {
      await instance('Usuarios/Contactos/Eliminar', { method: 'PUT', data: { idcontacto: parseInt(idContacto) } })
    } catch (error) {
      console.log(error)
    }
  }

  return { actualizarContacto, eliminarContactos }
})
