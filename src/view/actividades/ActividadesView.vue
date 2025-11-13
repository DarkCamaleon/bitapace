<!-- <script setup>
import { RouterView } from 'vue-router';
import { ref, watch } from 'vue';

import Toolbar from 'primevue/toolbar';


import CalendarioActividades from './calendario_actividades/CalendarioActividades.vue';

import SelectGeneralidades from '@/components/SelectGeneralidades.vue';
import { useCursosStore } from '@/stores/cursos';
import { storeToRefs } from 'pinia';

const useCursos = useCursosStore();
const { recargarCursos } = useCursos;
const { lista } = storeToRefs(useCursos);

const institucionSelected = ref(null);

watch(institucionSelected, (newValue) => {
    if (newValue) {
        recargarCursos(newValue);
    }
});

</script>

<template>
    <section class="-mt-15 px-3 space-y-4"> -->
<!-- <Toolbar>
            <template #start>
                <div class="flex gap-4">
                    <selectGeneralidades v-model="institucionSelected" type="instituciones"></selectGeneralidades>
                    <Select variant="filled" :options="lista" optionLabel="DESCRIPCION" optionValue="CURSO_ID"
                        placeholder="Seleccione Curso" :disabled="!lista"></Select>
                </div>

            </template>

<template #center>

            </template>

<template #end>
            </template>
</Toolbar> -->
<!-- <Card class="p-4">
            <template #content>
                <CalendarioActividades></CalendarioActividades>
            </template>
        </Card>
    </section>
</template> -->

<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <section class="-mt-15 px-3">
    <RouterView> </RouterView>
  </section>
</template>
