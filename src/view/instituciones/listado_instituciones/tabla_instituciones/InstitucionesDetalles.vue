<script setup>
// VARIABLES GLOBALES
import { ref, watch, onMounted } from 'vue'
// COMPONENTES PRIME
import Column from 'primevue/column'
import Skeleton from 'primevue/skeleton'
import DataTable from 'primevue/datatable'
import Tag from 'primevue/tag'
import { storeToRefs } from 'pinia'
import { useInstitucionesStore } from '@/stores/instituciones'
import { useGeneralidadesStore } from '@/stores/generalidades'

const useGeneralidades = useGeneralidadesStore()
const useInstituciones = useInstitucionesStore()
const { recargarInstituciones, cambiarEstado } = useInstituciones
const { lista } = storeToRefs(useInstituciones)
const { institucionesGeneralidades } = useGeneralidades;

// COMPONENTE
import ActualizarInstitucion from '../../actualizar_institucion.vue/ActualizarInstitucion.vue'
// COMPOSABLES
import { sweetAlert } from '@/composable/sweet_alert'

const institutes = ref([])
const estado = ref('idle')
const visible = ref(false)
const examples = ref(new Array(7))
const institucionSelected = ref(null)

onMounted(async () => {
    estado.value = 'loading'
    await recargarInstituciones()
    institutes.value = lista.value || []
    estado.value = 'finish'
})

function getSeverity(status) {
    switch (status) {
        case 'Activo':
            return 'badge-abierto'
        case 'Inactivo':
            return 'badge-cancelado'
        default:
            return 'secondary'
    }
}

const editRow = (data) => {
    institucionSelected.value = data
    visible.value = true
}

const changeEstado = (data) => {

    if (!data) return;

    const nuevoEstado = data.ESTADO_ID === "1" ? 2 : 1;

    const json = {
        institucion: data.INSTITUCION_ID,
        estado: nuevoEstado
    };

    const accion = nuevoEstado === 1 ? 'activar' : 'desactivar';
    const textoEstado = nuevoEstado === 1 ? 'activa' : 'inactiva';

    sweetAlert.alertConfirm({
        title: `¿Deseas ${accion} esta institución?`,
        text: `Si confirmas, la institución quedará marcada como ${textoEstado} en el sistema.`,
        icon: 'info',
        onConfirm: async () => {
            try {
                await cambiarEstado(json);
                estado.value = 'loading'
                await recargarInstituciones();
                await institucionesGeneralidades();
                estado.value = 'finish'
            } catch (error) {
                console.log(error);
            }
        }
    });
}
</script>

<template>
    <Card class="mt-4">
        <template #content>
            <!-- SKELETON DE TABLA  -->
            <DataTable v-if="estado === 'loading'" stripedRows :value="examples">
                <Column header="Nombre">
                    <template #body>
                        <Skeleton width="100%" height="1.5rem" />
                    </template>
                </Column>
                <Column header="RDB">
                    <template #body>
                        <Skeleton width="100%" height="1.5rem" />
                    </template>
                </Column>
                <Column header="Dirección">
                    <template #body>
                        <Skeleton width="100%" height="1.5rem" />
                    </template>
                </Column>
                <Column header="Télefono">
                    <template #body>
                        <Skeleton width="100%" height="1.5rem" />
                    </template>
                </Column>
                <Column header="Correo">
                    <template #body>
                        <Skeleton width="100%" height="1.5rem" />
                    </template>
                </Column>
                <Column header="Ciudad">
                    <template #body>
                        <Skeleton width="100%" height="1.5rem" />
                    </template>
                </Column>
                <Column header="Estado">
                    <template #body>
                        <Skeleton width="100%" height="1.5rem" />
                    </template>
                </Column>
            </DataTable>
            <!-- TABLA DE INSTITUCIONES YA CARGADAS -->
            <DataTable v-else stripedRows editMode="row" dataKey="INSTITUCION_ID" :value="lista" paginator :rows="5"
                :rowsPerPageOptions="[5, 10, 20, 50]">
                <!-- EMPTY DE LA TABLA  -->
                <template #empty>
                    <div class="flex items-center justify-center flex-col space-y-2 h-[12rem]" role="status">
                        <i class="pi pi-search text-amber-400 text-5xl animate-bounce" aria-hidden="true"></i>
                        <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
                        <p class="text-gray-500 text-sm text-semibold">Prueba agregando una institución</p>
                    </div>
                </template>

                <Column field="NOMBRE_INSTITUCION" sortable header="Nombre" name="nombre"> </Column>
                <Column field="RBD" sortable header="RDB" name="rbd"> </Column>
                <Column field="DIRECCION_INSTITUCION" sortable header="Dirección" name="direccion"> </Column>
                <Column field="TELEFONO" sortable header="Télefono" name="telefono"> </Column>
                <Column field="CORREO" sortable header="Correo" name="correo"> </Column>
                <Column field="COMUNA" sortable header="Ciudad" name="Comuna"> </Column>
                <Column field="ESTADO" sortable header="Estado" name="estado">
                    <template #body="{ data }">
                        <Tag :value="data.ESTADO" :class="getSeverity(data.ESTADO)" />
                    </template>
                </Column>
                <Column header="Acciones">
                    <template #body="{ data }">
                        <Button icon="pi pi-pencil" class="p-button-rounded p-button-text p-button-secondary"
                            @click="editRow(data)" />
                        <Button icon="pi pi-arrow-right-arrow-left"
                            class="p-button-rounded p-button-text p-button-secondary" @click="changeEstado(data)" />
                        <!-- <Button icon="pi pi-trash" class="p-button-rounded p-button-text p-button-danger" /> -->
                    </template>
                </Column>
            </DataTable>
        </template>
    </Card>

    <ActualizarInstitucion v-if="institucionSelected" v-model="visible" :data="institucionSelected" />
</template>
