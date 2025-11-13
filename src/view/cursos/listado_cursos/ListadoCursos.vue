<script setup>
// VARIABLES
import { ref, watch } from 'vue'
// COMPONENTES PRIME

// COMPONENTES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
import CursosInstitucion from './tabla_cursos/CursosInstitucion.vue'
import FormDatosCursos from '../registro_cursos/sub_formularios/FormDatosCursos.vue'

const institucionSelected = ref(null)

watch(institucionSelected, (newValue) => { })

const visible = ref(false)
</script>

<template>
  <Card>
    <template #title>
      <span class="font-semibold">Cursos</span>
      <hr class="text-gray-200" />
    </template>
    <template #content>
      <div class="grid grid-cols-1 xl:flex xl:justify-between gap-4">
        <!-- Filtro de instituciones -->
        <div class="flex flex-col gap-2 xl:w-[30rem]">
          <SelectGeneralidades v-model="institucionSelected" type="instituciones"></SelectGeneralidades>
        </div>
        <Button label="Nuevo curso" icon="pi pi-plus" class="btn-secondary" @click="visible = true"></Button>
      </div>
    </template>
  </Card>
  <template v-if="!institucionSelected">
    <div
      class="border border-gray-300 flex flex-col items-center justify-center py-10 text-gray-500 space-y-2 rounded-xl mt-4 bg-[#FAFAFA]">
      <i class="pi pi-building text-5xl text-gray-300"></i>
      <span class="font-semibold text-gray-600">No has seleccionado una institución</span>
      <p class="text-sm text-gray-400">Selecciona una para ver sus cursos</p>
    </div>
  </template>
  <CursosInstitucion v-else :institucion="institucionSelected"></CursosInstitucion>
  <FormDatosCursos v-model="visible"></FormDatosCursos>
</template>
