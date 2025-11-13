<script setup>
// VARIABLES GLOBALES
import { ref, watch } from 'vue'
// COMPONENTES PRIME
import SelectButton from 'primevue/selectbutton'

// COMPONENTE 
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
import UsuariosRegistrados from './tabla_usuarios/UsuariosRegistrados.vue';
import { instance } from '@/composable/axios_instance';
// COMPOSABLES


const cursos = ref([]);
const cursoSelected = ref(null);
const institucionSelected = ref(null);
const getCursos = async (id) => {
    try {
        if (!institucionSelected) return;
        const response = await instance('Instituciones/Cursos/', { method: 'GET', params: { institucion: parseInt(id) } })
        cursos.value = response.data?.message || [];
    } catch (error) {

    }
}

const options = ref([
    { label: 'Todos', value: 'todos', icon: 'pi pi-filter-slash' },
    { label: 'Docente', value: '4', icon: 'pi pi-user-edit' },
    { label: 'Estudiante', value: '5', icon: 'pi pi-graduation-cap' },
    { label: 'Contraparte', value: '3', icon: 'pi pi-sitemap' },
    { label: 'Unap', value: '2', icon: 'pi pi-shield' },
])
const first = ref('todos')


watch(institucionSelected, (newValue) => {
    if (newValue) {
        getCursos(newValue);
    }
});

</script>

<template>
    <Card>
        <template #title>
            <span class="font-semibold">Usuarios</span>
        </template>
        <template #subtitle> </template>
        <template #content>
            <div class="grid grid-cols-1 xl:flex xl:justify-start gap-4">
                <!-- Filtro de instituciones -->
                <div class="flex flex-col gap-2">
                    <span class="font-bold">Filtro por Institucion</span>
                    <SelectGeneralidades v-model="institucionSelected" type="instituciones"></SelectGeneralidades>
                </div>
                <div class="flex flex-col gap-2">
                    <span class="font-bold">Filtro por Curso</span>
                    <Select v-model="cursoSelected" :options="cursos" optionLabel="DESCRIPCION" optionValue="CURSO_ID"
                        variant="filled" placeholder="Seleccione curso"></Select>
                </div>
                <div class="flex flex-col gap-2">
                    <span class="font-bold">Filtro por roles</span>
                    <SelectButton v-model="first" :options="options" :allowEmpty="false" optionLabel="label"
                        optionValue="value" dataKey="value" aria-labelledby="custom">
                        <template #option="slotProps">
                            <div class="flex gap-2">
                                <i :class="slotProps.option.icon"></i>
                                <span class="hidden xl:inline">
                                    {{ slotProps.option.label }}
                                </span>
                            </div>
                        </template>
                    </SelectButton>
                </div>
            </div>
        </template>
    </Card>

    <UsuariosRegistrados :institucion="institucionSelected" :rol="first" :curso="cursoSelected"></UsuariosRegistrados>

</template>
