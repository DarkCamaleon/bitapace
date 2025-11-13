<script setup>
// VARIABLES
import { ref, watch } from 'vue'
// COMPONENTES PRIME

// COMPONENTES
import InstitucionesDetalles from './tabla_instituciones/InstitucionesDetalles.vue'
import FormDatosInstituciones from './registro_instituciones/sub_formularios/FormDatosInstituciones.vue'
const institucionSelected = ref(null)

const visible = ref(false)
</script>

<template>
  <Card>
    <template #title>
      <div class="flex justify-between items-center">
        <span class="font-semibold">Instituciones</span>
        <Button label="Nueva institución" icon="pi pi-plus" @click="visible = true" class="btn-secondary"></Button>
      </div>
    </template>
  </Card>

  <FormDatosInstituciones v-model="visible"></FormDatosInstituciones>
  <InstitucionesDetalles></InstitucionesDetalles>
</template>
