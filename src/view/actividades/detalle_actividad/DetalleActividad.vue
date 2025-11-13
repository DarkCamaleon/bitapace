<script setup>
defineOptions({
  name: 'DetalleActividad',
})

//  VARIABLES GLOBALES
import { computed, ref, watch } from 'vue'
// COMPONENTES PRIME
import Tag from 'primevue/tag'
import Skeleton from 'primevue/skeleton'
import Paginator from 'primevue/paginator'
import Menu from 'primevue/menu'
// COMPONENTES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
// COMPOSABLES
import { useFormateoString } from '@/composable/use_formate_string'
// STORES
import { useActividadesStore } from '@/stores/actividades'
import { useCursosStore } from '@/stores/cursos'
import { useGeneralidadesStore } from '@/stores/generalidades'
import { storeToRefs } from 'pinia'
import router from '@/router'

const useGeneralidad = useGeneralidadesStore()

const { indicadoresGeneralidades } = useGeneralidad
const { indicadores } = storeToRefs(useGeneralidad)

const { capitalize } = useFormateoString()
const useActividad = useActividadesStore()
const useCursos = useCursosStore()
const { actividadesPorCurso, actividadesArchivos, detalleActividad } = useActividad
const { actividadesxCurso, actividadArchivos, actividad, estado } = storeToRefs(useActividad)
const { recargarCursos, miembrosCurso } = useCursos
const { lista, miembros } = storeToRefs(useCursos)

const ejemplosArray = Array.from({ length: 6 })
const miembrosArray = ref([])
const cursoSelected = ref(null)
const actividadSelected = ref(null)
const institucionSelected = ref(null)
const indicadorSelected = ref(null)
const idActividad = ref()
const visible = ref()
const menus = ref([])
const items = ref([
  {
    label: 'Acciones',
    items: [
      {
        label: 'Editar',
        icon: 'pi pi-pencil',
      },
      {
        label: 'Detalle',
        icon: 'pi pi-eye',
        command: () => verActividad(id),
      },
    ],
  },
])
if (indicadorSelected || cursoSelected) {
  actividadesxCurso.value = []
}

const verActividad = (id) => {
  idActividad.value = id
  router.push(`detalle/${idActividad.value}`)
}

const toggle = (event, i, actividad) => {
  items.value[0].items[1].command = () => verActividad(actividad)
  menus.value[i]?.toggle(event)
}

watch(institucionSelected, (newValue) => {
  if (newValue) {
    actividadesxCurso.value = []
    cursoSelected.value = null

    recargarCursos(newValue)
  } else {
    // si se deselecciona la institución
    actividadesxCurso.value = []
    cursoSelected.value = null
  }
})

watch(cursoSelected, async (newValue) => {
  if (newValue) {
    actividadesxCurso.value = []
    await actividadesPorCurso(newValue)
  }
})

watch(
  actividadesxCurso,
  async (newValue) => {
    if (!newValue) return
    // for (const a of newValue) {
    //   await actividadesArchivos(a.ACTIVIDAD_ID)
    // }
  },
  { immediate: false },
)

watch(actividadSelected, async (newValue) => {
  try {
    await detalleActividad(newValue)
  } catch (error) {
    console.log(error)
  }
})

const severity = (estado) => {
  switch (estado) {
    case '1': // VIGENTE
      return 'success'
  }
}

const habilidad = (habilidadId) => {
  switch (habilidadId) {
    case '11':
      return 'habilidad-comunicacion' // Comunicación
    case '2':
      return 'habilidad-analitica' // Pensamiento crítico
    case '19':
      return 'habilidad-iniciativa' // Trabajo en equipo
    case '6':
      return 'habilidad-liderazgo' // Liderazgo
    case '9':
      return 'habilidad-innovacion' // Innovación
    case '14':
      return 'habilidad-disciplina' // Disciplina
    default:
      return 'habilidad-neutral' // Otra o no definida
  }
}

const badgeEstado = (rolId) => {
  switch (rolId) {
    case '1':
      return 'badge-abierto'
    case '2':
      return 'badge-cancelado'
    default:
      return 'secondary'
  }
}
const horaInicio = computed(() => {
  return (actividad.HORARIO_INICIO || '').split(' ')[1] || ''
})

const first = ref(0)
const rows = ref(6)

// Subconjunto de actividades visibles
const actividadesPaginadas = computed(() => actividadesxCurso.value.slice(first.value, first.value + rows.value))

// Evento al cambiar de página
const onPageChange = (e) => {
  first.value = e.first
  rows.value = e.rows
}
</script>

<template>
  <Card>
    <template #title>
      <span class="font-bold">Actividades de un curso</span>
      <hr class="text-gray-300 mt-2" />
    </template>
    <template #content>
      <div class="flex xl:justify-start gap-2">
        <!-- INSTITUCIÓN -->
        <div class="flex flex-col gap-2">
          <span class="font-semibold text-gray-600">Institución</span>
          <SelectGeneralidades v-model="institucionSelected" type="instituciones" />
        </div>

        <!-- CURSO -->
        <div class="flex flex-col gap-2">
          <span class="font-semibold text-gray-600">Curso</span>
          <Select v-model="cursoSelected" variant="filled" :options="lista" optionLabel="DESCRIPCION"
            optionValue="CURSO_ID" placeholder="Seleccione Curso" :disabled="!institucionSelected" />
        </div>

        <div>
          <!-- <Button></Button> -->
        </div>
      </div>
    </template>
  </Card>

  <div v-if="!institucionSelected || !cursoSelected"
    class=" flex flex-col items-center justify-center py-10 text-gray-500 space-y-2 border border-gray-200 rounded-xl mt-4 bg-[#FAFAFA]">
    <i class="pi pi-building text-5xl text-gray-300"></i>
    <span class="font-semibold text-gray-600">No has seleccionado una institución</span>
    <p class="text-sm text-gray-400">Selecciona una para ver sus cursos y actividades</p>
  </div>

  <div v-else-if="cursoSelected && !actividadesxCurso.length && estado === 'terminado'"
    class=" flex flex-col items-center justify-center py-10 text-gray-500 space-y-2 border border-gray-200 rounded-xl mt-4 bg-[#FAFAFA]">
    <i class="pi pi-ticket text-5xl text-gray-300"></i>
    <span class="font-semibold text-gray-600">No se encontraron actividades</span>
    <p class="text-sm text-gray-400">Prueba añadiendo nuevos cursos al sistema y generando actividades</p>
  </div>

  <div class="grid xl:grid-cols-3 gap-4 mt-4">
    <template v-if="estado === 'cargando'">
      <template v-for="ejemplo in ejemplosArray">
        <Card>
          <template #title>
            <div class="my-4">
              <Skeleton width="20rem" class="mb-2"></Skeleton>
            </div>
            <hr class="text-gray-300 mt-2" />
          </template>
          <template #content>
            <div class="px-4">
              <Skeleton width="15rem" class="mb-3"></Skeleton>
              <Skeleton width="10rem" class="mb-3"></Skeleton>
              <Skeleton width="19rem" class="mb-3"></Skeleton>
              <Skeleton width="12rem" class="mb-3"></Skeleton>
            </div>
          </template>
          <template #footer>
            <div class="flex justify-between">
              <Skeleton width="10rem" class="mb-3"></Skeleton>
              <Skeleton width="4rem" class="mb-3"></Skeleton>
            </div>
          </template>
        </Card>
      </template>
    </template>

    <template v-for="(actividad, index) in actividadesPaginadas" :key="index">
      <Card>
        <template #title>
          <div class="flex items-center justify-between">
            <span class="font-bold text-sm xl:text-lg truncate">{{ capitalize(actividad.NOMBRE_ACTIVIDAD) }}</span>
            <Button icon="pi pi-ellipsis-h"
              class="px-4 p-button-rounded p-button-text p-button-secondary hover:bg-gray-200"
              @click="(e) => toggle(e, index, actividad.ACTIVIDAD_ID)" aria-haspopup="true"
              aria-controls="overlay_menu"></Button>
            <Menu :ref="(el) => (menus[index] = el)" :id="`overlay_menu_${index}`" :model="items" popup> </Menu>
          </div>
          <hr class="text-gray-300 mt-2" />
        </template>
        <template #content>
          <div class="flex flex-col gap-2 px-4">
            <div class="flex items-center gap-2">
              <i class="pi pi-star"></i>
              <span class="text-sm font-semibold text-gray-600">Habilidad:</span>
              <!-- <Tag :value="actividad.HABILIDAD" :class="[habilidad(actividad.HABILIDAD_ID), 'h-5 text-xs']"></Tag> -->
              <Tag :value="actividad.HABILIDAD" severity="secondary" class="text-xs"></Tag>
            </div>

            <div class="flex items-center gap-2">
              <i class="pi pi-calendar"></i>
              <span class="text-sm font-semibold text-gray-600">Fecha de actividad:</span>
              <span class="text-sm">{{ actividad.HORARIO_INICIO.split(' ')[0] }}</span>
            </div>

            <div class="flex items-center gap-2">
              <i class="pi pi-clock"></i>
              <span class="text-sm font-semibold text-gray-600">Hora de inicio:</span>
              <span class="text-sm">{{ actividad.HORARIO_INICIO.split(' ')[1] }}</span>
            </div>

            <div class="flex items-center gap-2">
              <i class="pi pi-clock"></i>
              <span class="text-sm font-semibold text-gray-600">Hora de termino:</span>
              <span class="text-sm">{{ actividad.HORARIO_TERMINO.split(' ')[1] }}</span>
            </div>

            <div class="flex items-center gap-2">
              <!-- <span class="text-sm font-semibold text-gray-600">Hrs. pedagogicas:</span>
              <span class="text-sm">{{ actividad.HORAS_PEDAGOGICAS }}</span> -->
            </div>
          </div>
        </template>
        <template #footer>
          <div class="flex justify-between items-center">
            <div class="flex items-center gap-2">
              <i class="pi pi-user"></i>
              <span class="text-sm font-semibold text-gray-600">Docente:</span>
              <span></span>
            </div>
            <Tag :value="actividad.ESTADO" severity="info" />
          </div>
        </template>
      </Card>
    </template>
    <Paginator v-if="actividadesxCurso.length && estado === 'terminado'" class="col-span-3" :first="first" :rows="rows"
      :rowsPerPageOptions="[6, 12, 18]" :totalRecords="actividadesxCurso.length"
      template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
      currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} actividades" @page="onPageChange" />
  </div>
</template>

<style scoped>
/* === PALETA HABILIDADES (ESTILOS VARIADOS) === */

/* Azul suave - analítico */
.p-tag.habilidad-analitica {
  background-color: #bfdbfe;
  /* azul pastel */
  color: #1e3a8a;
  /* azul profundo */
}

/* Amarillo - creatividad */
.p-tag.habilidad-creatividad {
  background-color: #fef9c3;
  /* amarillo claro */
  color: #854d0e;
  /* ámbar oscuro */
}

/* Rosa - comunicación */
.p-tag.habilidad-comunicacion {
  background-color: #fbcfe8;
  /* rosa claro */
  color: #831843;
  /* magenta oscuro */
}

/* Púrpura - liderazgo */
.p-tag.habilidad-liderazgo {
  background-color: #e9d5ff;
  /* lavanda */
  color: #581c87;
  /* violeta intenso */
}

/* Naranja - iniciativa */
.p-tag.habilidad-iniciativa {
  background-color: #fed7aa;
  /* durazno suave */
  color: #7c2d12;
  /* marrón rojizo */
}

/* Cian - innovación */
.p-tag.habilidad-innovacion {
  background-color: #a5f3fc;
  /* celeste brillante */
  color: #164e63;
  /* azul petróleo */
}

/* Gris oscuro - disciplina */
.p-tag.habilidad-disciplina {
  background-color: #d1d5db;
  /* gris claro */
  color: #111827;
  /* casi negro */
}
</style>
