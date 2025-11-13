<script setup>
// VARIABLES GLOBALES
import { ref, computed, watch } from 'vue'
import { useCursosStore } from '@/stores/cursos'
// COMPONENTES
import Tag from 'primevue/tag'
import Dialog from 'primevue/dialog'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
// COMPONENTES PRIME
import Skeleton from 'primevue/skeleton'
import { storeToRefs } from 'pinia'
//COMPOSABLES
import { sweetAlert } from '@/composable/sweet_alert'

const useCursos = useCursosStore()
const { miembrosCurso, eliminarMiembro } = useCursos
const { miembros, errorEstado, errorConsulta } = storeToRefs(useCursos)

const estado = ref('idle')
const emit = defineEmits(['update:modelValue'])
const props = defineProps({ modelValue: Boolean, data: Object })

const miembrosArray = ref([])
const internalVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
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

watch(
  () => internalVisible.value,
  (visible) => {
    if (visible) {
      if (errorEstado.value) {
        sweetAlert.error({
          title: 'Error en el servidor',
          text: 'Ocurrió un problema al cargar a los integrantes del curso. Por favor, intenta nuevamente más tarde.',
        })
        internalVisible.value = false
      }
    }
  },
)

watch(errorEstado, (newVal) => {
  if (newVal) {
    internalVisible.value = false
  }
})

watch(
  () => props.data?.CURSO_ID,
  async (newValue) => {
    if (!newValue) return

    errorEstado.value = false

    try {
      estado.value = 'loading'
      await miembrosCurso(newValue)
      const { Alumnos = [], Docentes = [] } = miembros.value || {}
      miembrosArray.value = [...Alumnos, ...Docentes]
      estado.value = 'finish'
    } catch (error) {
      errorEstado.value = true
    }
  },
  { immediate: true },
)

watch(miembros, async () => {
  try {
    const { Alumnos = [], Docentes = [] } = miembros.value || {}
    miembrosArray.value = [...Alumnos, ...Docentes]
  } catch (error) {
    errorEstado.value = true
  }
})

const deleteMiembro = (data) => {
  sweetAlert.alertConfirm({
    title: '¿Eliminar del curso?',
    text: `Si eliminas a ${data.NOMBRES} ${data.PRIMER_APELLIDO}, ya no formará parte del curso ni aparecerá en los reportes o estadísticas, aunque su registro general se mantendrá en el sistema.`,
    icon: 'warning',
    onConfirm: async () => {
      try {
        await eliminarMiembro(data.MIEMBRO_ID)
        console.log('finally')
        estado.value = 'loading'
        await miembrosCurso(props.data?.CURSO_ID)
        estado.value = 'finish'
      } catch (error) {
        console.log(error)
      }
    },
  })
}
</script>

<template>
  <Dialog v-model:visible="internalVisible" :draggable="false" modal class="w-[100rem]">
    <template #header>
      <div class="flex flex-wrap items-center justify-between w-full pb-2">
        <div class="flex flex-wrap items-center gap-2 text-gray-700">
          <span class="text-lg font-semibold text-gray-900">Integrantes</span>
          <span class="text-sm text-gray-500">• {{ data.NIVEL }}</span>
          <span class="text-sm text-gray-500">{{ data.DESCRIPCION }}</span>
          <span class="text-sm text-gray-500">{{ data.ANIO }}</span>
          <Tag :value="data.ESTADO" :severity="data.ESTADO === 'VIGENTE' ? 'success' : 'danger'" class="text-sm" />
        </div>
      </div>
    </template>

    <DataTable v-if="estado === 'loading'" scrollable stripedRows :value="Array(7)">
      <Column header="Nombres">
        <template #body>
          <Skeleton width="100%" height="1.5rem" />
        </template>
      </Column>
      <Column header="Primer apellido">
        <template #body>
          <Skeleton width="100%" height="1.5rem" />
        </template>
      </Column>
      <Column header="Segundo apellido">
        <template #body>
          <Skeleton width="100%" height="1.5rem" />
        </template>
      </Column>
      <Column header="Fecha ingreso">
        <template #body>
          <Skeleton width="100%" height="1.5rem" />
        </template>
      </Column>
      <Column header="Perfil">
        <template #body>
          <Skeleton width="100%" height="1.5rem" />
        </template>
      </Column>
      <Column header="Estado">
        <template #body>
          <Skeleton width="100%" height="1.5rem" />
        </template>
      </Column>
      <Column header="Acciones">
        <template #body>
          <Skeleton width="100%" height="1.5rem" />
        </template>
      </Column>
    </DataTable>

    <DataTable v-else-if="estado === 'finish'" sortField="NOMBRE_ROL" :sortOrder="-1" removableSort scrollable tableStyle="min-width:50rem" :value="miembrosArray" dataKey="MIEMBRO_ID" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]">
      <template #empty>
        <div class="flex items-center justify-center flex-col space-y-2 h-[12rem]" role="status">
          <i class="pi pi-search text-secondary-300 text-5xl animate-paused" aria-hidden="true"></i>
          <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
          <p class="text-gray-500 text-sm text-semibold">No existe ningun integrante asociado al curso actualmente</p>
        </div>
      </template>
      <Column field="NOMBRES" sortable header="Nombres"></Column>
      <Column field="PRIMER_APELLIDO" sortable header="Primer apellido"></Column>
      <Column field="SEGUNDO_APELLIDO" sortable header="Segundo apellido"></Column>
      <Column field="FECHA_REGISTRO" sortable header="Fecha ingreso"></Column>
      <Column field="NOMBRE_ROL" sortable header="Perfil">
        <template #body="{ data }">
          <Tag :value="data.NOMBRE_ROL" :severity="data.NOMBRE_ROL === 'Docente' ? 'success ' : 'warn'" />
        </template>
      </Column>
      <Column field="ESTADO" sortable header="Estado" name="Estado">
        <template #body="{ data }">
          <Tag :value="data.ESTADO" :class="getSeverity(data.ESTADO)" />
        </template>
      </Column>
      <Column header="Acciones">
        <template #body="{ data }">
          <Button icon="pi pi-trash" class="p-button-rounded p-button-text p-button-danger" @click="deleteMiembro(data)" />
        </template>
      </Column>
    </DataTable>
  </Dialog>
</template>
