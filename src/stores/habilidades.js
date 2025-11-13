import { ref } from 'vue'
import { defineStore } from 'pinia'
import { instance } from '@/composable/axios_instance'

export const useHabilidadesStore = defineStore('', () => {
  const habilidades = ref(null)
  const loader = ref(false)

  async function habilidadesActividad(params) {
    try {
      loader.value = true
      const response = await instance('Actividades/Habilidades', { method: 'GET' })
      habilidades.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    } finally {
      loader.value = false
    }
  }

  return {
    loader,
    habilidades,
    habilidadesActividad,
  }
})
