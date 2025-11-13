<script setup>
// VARIABLES GLOBALES
import { onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useCursosStore } from '@/stores/cursos'
// COMPONENTES PRIME
import Tag from 'primevue/tag'
import Column from 'primevue/column'
import Skeleton from 'primevue/skeleton'
import DataTable from 'primevue/datatable'
// COMPONENTE
import ActualizarCurso from '../../actualizar_curso/ActualizarCurso.vue'
import DetalleCurso from '../../detalle_curso/DetalleCurso.vue'
import RegistroMiembros from '../../agregar_miembros/RegistroMiembros.vue'
// COMPOSABLES
import { sweetAlert } from '@/composable/sweet_alert'

const useCursos = useCursosStore()
const { eliminarCurso, recargarCursos } = useCursos
const { lista } = storeToRefs(useCursos)

const selectedCurso = ref(null)
const visible = ref(false)
const cursos = ref([])
const estado = ref('idle')
const props = defineProps({
  institucion: {
    type: String,
  },
})
const visibleDetalles = ref(false)
const visibleAddMiembros = ref(false)

onMounted(async () => {
  if (props.institucion) {
    estado.value = 'loading'
    await recargarCursos(props.institucion)
    estado.value = 'finish'
  }
})

watch(
  () => props.institucion,
  async (newValue) => {
    if (newValue) {
      estado.value = 'loading'
      useCursos.recargarCursos(newValue)
      estado.value = 'finish'
    }
  },
)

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
  selectedCurso.value = data
  visible.value = true
}

const deleteRow = (data) => {
  sweetAlert.alertConfirm({
    title: '¿Eliminar curso?',
    text: `El curso ${data.DESCRIPCION} será eliminado.`,
    icon: 'warning',
    onConfirm: async () => {
      try {
        await eliminarCurso(data.CURSO_ID)
      } catch (error) {
        console.log(error)
      } finally {
        await recargarCursos(data.INSTITUCION_ID)
      }
    },
  })
}

const showDetalles = (data) => {
  selectedCurso.value = data
  visibleDetalles.value = true
}

const addMiembros = (data) => {
  selectedCurso.value = data
  visibleAddMiembros.value = true
}
</script>

<template>
  <Card class="mt-4">
    <template #content>
      <!-- SKELETON -->
      <DataTable v-if="estado === 'loading'" scrollable stripedRows :value="Array(7)">
        <Column header="Nivel">
          <template #body>
            <Skeleton width="100%" height="1.5rem" />
          </template>
        </Column>
        <Column header="Letra">
          <template #body>
            <Skeleton width="100%" height="1.5rem" />
          </template>
        </Column>
        <Column header="Año">
          <template #body>
            <Skeleton width="100%" height="1.5rem" />
          </template>
        </Column>
        <Column header="Fecha registro">
          <template #body>
            <Skeleton width="100%" height="1.5rem" />
          </template>
        </Column>
        <Column header="Estado">
          <template #body>
            <Skeleton width="100%" height="1.5rem" />
          </template>
        </Column>
        <Column header="Última modificación">
          <template #body>
            <Skeleton width="100%" height="1.5rem" />
          </template>
        </Column>
        <Column header="Acciones">
          <template #body>
            <div class="flex gap-4">
              <Skeleton height="1.5rem" />
              <Skeleton height="1.5rem" />
              <Skeleton height="1.5rem" />
            </div>
          </template>
        </Column>
      </DataTable>

      <DataTable v-if="estado === 'finish'" removableSort scrollable tableStyle="min-width:50rem" :value="lista" dataKey="CURSO_ID" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]">
        <template #empty>
          <div class="flex items-center justify-center flex-col space-y-2 h-[12rem]" role="status">
            <i class="pi pi-search text-indigo-300 text-5xl animate-paused" aria-hidden="true"></i>
            <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
            <p class="text-gray-500 text-sm text-semibold">Prueba agregando algunos cursos</p>
          </div>
        </template>
        <Column field="NIVEL" sortable header="Nivel"></Column>
        <Column field="DESCRIPCION" sortable header="Letra"></Column>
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
            <Button icon="pi pi-pencil" class="p-button-rounded p-button-text p-button-secondary" @click="editRow(data)" />
            <Button icon="pi pi-eye" class="p-button-rounded p-button-text p-button-secondary" @click="showDetalles(data)" />
            <Button icon="pi pi-plus" class="p-button-rounded p-button-text p-button-secondary" @click="addMiembros(data)" />
            <Button icon=" pi pi-trash" class="p-button-rounded p-button-text p-button-danger" @click="deleteRow(data)" />
          </template>
        </Column>
      </DataTable>
    </template>
  </Card>

  <RegistroMiembros v-if="visibleAddMiembros" v-model="visibleAddMiembros" :data="selectedCurso"></RegistroMiembros>
  <DetalleCurso v-if="visibleDetalles" v-model="visibleDetalles" :data="selectedCurso"></DetalleCurso>
  <ActualizarCurso v-if="visible" v-model="visible" :data="selectedCurso" />
</template>
