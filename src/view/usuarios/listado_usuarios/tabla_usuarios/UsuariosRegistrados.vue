<script setup>
// VARIABLES GLOBALES
import { ref, watch } from 'vue'
// COMPONENTES PRIME
import Tag from 'primevue/tag'
import Column from 'primevue/column'
import Skeleton from 'primevue/skeleton'
import DataTable from 'primevue/datatable'

// COMPONENTE 
// COMPOSABLES
import { instance } from '@/composable/axios_instance';

const props = defineProps({
    institucion: { type: String },
    rol: { type: String },
    curso: { type: String },
});

const getMiembrosInstitucion = async (idInstitucion) => {
    try {
        const response = await instance('Instituciones/Usuarios', { method: 'GET', params: { institucion: parseInt(idInstitucion) } });
    } catch (error) {

    }
}

const getMiembrosRoles = async () => {
    try {

    } catch (error) {

    }
}

const getMiembrosCursos = async () => {
    try {
        const response = await instance('Cursos/Miembro/', { method: 'GET', params: {} })
    } catch (error) {

    }
}

watch(() => props.institucion, (newValue) => {
    console.log("institcion", newValue);
    if (newValue) {

        getMiembrosInstitucion(newValue);
    }

});

watch(() => props.rol, (newValue) => {
    console.log("rol", newValue)

});

watch(() => props.curso, (newValue) => {
    console.log("curso", newValue);

    if (newValue) {
        getMiembrosCursos(newValue);
    }
});

</script>

<template>

    <Card class="mt-4">
        <template #content>
            <DataTable removableSort scrollable :value="cursos" dataKey="CURSO_ID" paginator :rows="5"
                :rowsPerPageOptions="[5, 10, 20, 50]">

                <Column field="DESCRIPCION" sortable header="Letra"></Column>
                <Column field="NIVEL" sortable header="Nivel"></Column>
                <Column field="ANIO" sortable header="Año"></Column>
                <Column field="FECHA_REGISTRO" sortable header="Fecha registro"></Column>
                <Column field="ESTADO" sortable header="Estado" name="estado">
                    <template #body="{ data }">
                        <Tag :value="data.ESTADO" :class="getSeverity(data.ESTADO)" />
                    </template>
                </Column>
                <Column field="ULTIMA_MODIFICACION" sortable header="Última modificación">
                    <template #body="{ data }">
                        <span :class="!data.ULTIMA_MODIFICACION ? 'opacity-80' : data.ULTIMA_MODIFICACION">
                            {{ data.ULTIMA_MODIFICACION || 'Sin registro' }}
                        </span>
                    </template>
                </Column>
                <Column header="Acciones">
                    <template #body="{ data }">
                        <Button icon="pi pi-pencil" class="p-button-rounded p-button-text p-button-secondary"
                            @click="editRow(data)" />

                        <Button icon="pi pi-trash" class="p-button-rounded p-button-text p-button-danger" />
                    </template>
                </Column>

                <template #empty>
                    <div class="flex items-center justify-center flex-col space-y-2 h-[12rem]" role="status">
                        <i class="pi pi-search text-indigo-300 text-5xl animate-paused" aria-hidden="true"></i>
                        <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
                    </div>
                </template>


            </DataTable>
        </template>
    </Card>


</template>