import { defineStore } from 'pinia'
import { ref } from 'vue'
import { instance } from '@/composable/axios_instance'

export const useGeneralidadesStore = defineStore('generalidades', () => {
  const sexos = ref([])
  const paises = ref([])
  const generos = ref([])
  const comunas = ref([])
  const perfiles = ref([])
  const contactos = ref([])
  const indicadores = ref([])
  const instituciones = ref([])

  const loaded = ref(false)
  const loading = ref(false)

  async function cargarGeneralidades() {
    if (loaded.value || loading.value) return
    try {
      loading.value = true
      await Promise.all[(institucionesGeneralidades(), perfilesGeneralidades(), contactosGeneralidades(), paisesGeneralidades(), comunasGeneralidades(), sexosGeneralidades(), generosGeneralidades())]
    } catch (error) {
    } finally {
      loading.value = false
      loaded.value = true
    }
  }

  async function institucionesGeneralidades(estado = 1) {
    try {
      const response = await instance('Instituciones/', { method: 'GET', params: { estado: estado } })
      instituciones.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function perfilesGeneralidades() {
    try {
      const response = await instance('Roles/', { method: 'GET' })
      perfiles.value = response.data?.message || []
    } catch (error) {}
  }

  async function contactosGeneralidades() {
    try {
      const response = await instance('Generales/Contactos', { method: 'GET' })
      contactos.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  async function paisesGeneralidades() {
    try {
      const response = await instance('Generales/Paises', { method: 'GET' })
      paises.value = response.data.message?.map((p) => ({ label: p.PAIS, value: p.PAIS })) || []
    } catch {
      console.log(error)
    }
  }

  async function comunasGeneralidades() {
    try {
      const response = await instance('Generales/Comunas', { method: 'GET' })
      comunas.value = response.data?.message.map((c) => ({ label: c.COMUNA, value: c.COMUNA })) || []
    } catch {
      console.log(error)
    }
  }

  async function sexosGeneralidades() {
    try {
      const response = await instance('Generales/Sexos', { method: 'GET' })
      sexos.value = response.data.message?.map((s) => ({ label: s.SEXO, value: s.SEXO })) || []
    } catch {
      console.log(error)
    }
  }

  async function generosGeneralidades() {
    try {
      const response = await instance('Generales/Generos', { method: 'GET' })
      generos.value = response.data.message?.map((g) => ({ label: g.GENERO, value: g.GENERO })) || []
    } catch {
      console.log(error)
    }
  }

  async function indicadoresGeneralidades(tipoIndicador) {
    try {
      const response = await instance('Generales/Indicadores', { method: 'GET', params: { indicador: tipoIndicador } })
      indicadores.value = response.data?.message || []
    } catch (error) {
      console.log(error)
    }
  }

  return {
    sexos,
    generos,
    comunas,
    contactos,
    perfiles,
    indicadores,
    instituciones,
    paises,
    generosGeneralidades,
    sexosGeneralidades,
    comunasGeneralidades,
    paisesGeneralidades,
    contactosGeneralidades,
    perfilesGeneralidades,
    institucionesGeneralidades,
    cargarGeneralidades,
    indicadoresGeneralidades,
  }
})
