<script setup>
// VARIABLES GLOBALES
import { ref, computed, onMounted, watch, warn } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'

// COMPONENTES PRIME
import Dialog from 'primevue/dialog'
import Textarea from 'primevue/textarea'
import Editor from 'primevue/editor'
import Message from 'primevue/message'
import Tag from 'primevue/tag'
import Skeleton from 'primevue/skeleton'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import InputNumber from 'primevue/inputnumber'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'

// COMPONENTES
// COMPOSABLES
// STORES
import { useCursosStore } from '@/stores/cursos'
import { useActividadesStore } from '@/stores/actividades'
import { useGeneralidadesStore } from '@/stores/generalidades'
import { useAsistenciasStore } from '@/stores/asistencia'
// actividades
const useActividades = useActividadesStore()
const { detalleActividad, insertarIndicador, indicadoresActividad } = useActividades
const { actividad, estado, indicadoresAct } = storeToRefs(useActividades)
// generalidades indicadores
const useGeneralidad = useGeneralidadesStore()
const { indicadoresGeneralidades } = useGeneralidad
const { indicadores } = storeToRefs(useGeneralidad)
// cursos
const useCursos = useCursosStore()
const { miembrosCurso } = useCursos
const { lista, miembros } = storeToRefs(useCursos)
// assitencia
const useAsistencia = useAsistenciasStore()
const { registrarAsistencia, asistenciaActividad } = useAsistencia
const { asistencia } = storeToRefs(useAsistencia)
// LOGICA

const router = useRouter()
const idActividad = router.currentRoute.value.params.actividadId
console.log(idActividad)

const volverAtras = () => {
  // Usar el historial del navegador para volver atrás
  // Esto mantiene el estado automáticamente gracias a keep-alive
  if (window.history.length > 1) {
    router.back()
  } else {
    // Si no hay historial, navegar directamente
    router.push('/actividades/detalleActividad')
  }
}
const estudiantesArray = ref([])
const docentesArray = ref([])
const selectEstudiantes = ref()
const indicadoresConValor = ref([])
const editor = ref()

watch(
  () => idActividad,
  async (newValue) => {
    if (!newValue) return
    await detalleActividad(newValue)
    if (actividad) {
      if (actividad.value.INDICADORES) await indicadoresGeneralidades(actividad.value.INDICADORES)
      await asistenciaActividad(idActividad)
      await indicadoresActividad(idActividad)

      if (asistencia.value) {
        await miembrosCurso(actividad.value.CURSO_ID)
        docentesArray.value = miembros.value.Docentes
      } else {
        await miembrosCurso(actividad.value.CURSO_ID)
        docentesArray.value = miembros.value.Docentes
        estudiantesArray.value = miembros.value.Alumnos
      }
    }
  },
  { immediate: true },
)

const actualizarIndicadoresConValor = () => {
  if (!indicadores.value?.length) return
  indicadoresConValor.value = indicadores.value.map((ind) => {
    const act = indicadoresAct.value.find((a) => a.INDICADOR_ID === ind.INDICADOR_ID)
    return {
      ...ind,
      FRECUENCIA: act?.FRECUENCIA ?? 0,
    }
  }) || indicadores.value;
}
watch(
  indicadoresAct,
  (newValue) => {
    if (newValue.length) {
      actualizarIndicadoresConValor()
    }
  },
  { immediate: true },
)

const marcarAsistenciaGlobal = async () => {
  // const idFormateada = parseInt(idActividad)
  if (!idActividad || !selectEstudiantes.value?.length) return
  try {
    const json = {
      actividad: idActividad,
      integrantes: selectEstudiantes.value.map((est) => ({
        usuario: parseInt(est.USUARIO_ID),
        presente: true,
      })),
    }
    await registrarAsistencia(json)
    await asistenciaActividad(idActividad)
    selectEstudiantes.value = []
  } catch (error) {
    console.log(error)
  }
}

const marcarAsistenciaIndividual = () => { }

const registrarIndicador = async ({ valid, values }) => {
  try {
    const json = Object.entries(values)
      .filter(([_, value]) => value != null && value !== '' && Number(value) !== 0)
      .map(([index, value]) => ({
        actividad: parseInt(idActividad),
        indicador: index,
        gestionador: '92',
        frecuencia: Number(value),
      }))

    await insertarIndicador(json)
    await indicadoresActividad(idActividad)
    actualizarIndicadoresConValor()
  } catch (error) { }
}

const agregarComentario = () => { }

const dt = ref()
const buttonDisable = ref(true)
watch(selectEstudiantes, (newValue) => {
  buttonDisable.value = newValue.length === 0
})

const limpiarCheckbox = () => {
  selectEstudiantes.value = []
}
</script>

<template>
  <!-- Botón de retorno -->

  <!-- Vista cargando -->
  <div v-if="estado === 'cargando'" class="grid grid-cols-4 gap-4 items-stretch">
    <Card class="col-span-4 xl:col-span-2 h-full">
      <template #title>
        <div class="flex flex-col items-center justify-center xl:items-start gap-2 mb-2">
          <Skeleton width="20rem"> </Skeleton>
        </div>
        <hr class="text-gray-200" />
      </template>
      <template #content>
        <div class="flex flex-col gap-4">
          <Skeleton width="15rem"> </Skeleton>
          <Skeleton width="17rem"> </Skeleton>
          <Skeleton width="20rem"> </Skeleton>
          <Skeleton width="20rem"> </Skeleton>
          <Skeleton height="15rem"> </Skeleton>
        </div>
      </template>
    </Card>

    <Card class="col-span-4 xl:col-span-2 h-full">
      <template #title>
        <div class="flex flex-col items-start gap-2 mb-2">
          <Skeleton width="18rem"> </Skeleton>
        </div>
        <hr class="text-gray-200" />
      </template>
      <template #content>
        <div class="flex flex-col gap-4">
          <template v-for="n in 10" :key="n">
            <div class="flex gap-2">
              <Skeleton width="4rem" height="1.5rem" />
              <Skeleton height="1.5rem" />
            </div>
          </template>
        </div>
      </template>
    </Card>

    <Card class="col-span-4">
      <template #title>
        <Skeleton width="30rem" />
      </template>
      <template #content>
        <DataTable :value="new Array(4)">
          <Column header="Nombre">
            <template #body>
              <Skeleton height="1.5rem" />
            </template>
          </Column>
          <Column header="Estado">
            <template #body>
              <Skeleton height="1.5rem" />
            </template>
          </Column>
        </DataTable>
      </template>
    </Card>

    <Card class="col-span-4">
      <template #content>
        <div class="flex flex-col gap-4">
          <Skeleton height="10rem" />
          <Skeleton class="ml-auto" width="10rem" height="1.5rem" />

          <hr class="text-gray-200" />
          <template v-for="n in 2" :key="n">
            <div class="flex gap-2">
              <Skeleton height="3rem" />
            </div>
          </template>
        </div>
      </template>
    </Card>
  </div>
  <!-- vista cargada -->
  <div v-else="actividad" class="grid grid-cols-4 gap-4">
    <Card :class="[actividad.INDICADORES ? 'xl:col-span-2' : 'xl:col-span-4', 'bg-[#FAFAFA] col-span-4']">
      <template #title>
        <!-- <div class="mb-4">
          <Button label="Volver a actividades" icon="pi pi-arrow-left" class="btn-secondary" @click="volverAtras" />
        </div> -->
        <div class="flex flex-col items-center xl:flex-row xl:justify-between">
          <div class="flex flex-col items-center xl:items-start">
            <span class="text-lg xl:text-xl">{{ actividad.NOMBRE_ACTIVIDAD }}</span>
            <span class="text-sm xl:text-sm">
              <i class="pi pi-calendar-times"></i>
              Registro de actividad: {{ actividad.FECHA_REGISTRO }}
            </span>
          </div>
          <div class="flex flex-col justify-center">
            <span class="text-sm">
              Docente:
              {{docentesArray.map((d) => `${d.NOMBRES.split(' ')[0]} ${d.PRIMER_APELLIDO}`).join(', ') || ''}}
            </span>
          </div>
        </div>

        <hr class="text-gray-200" />
      </template>
      <template #content>
        <div class="grid grid-cols-1 items-start gap-2 mt-6 mb-4">
          <div :class="[actividad.INDICADORES ? 'flex flex-col' : 'grid-cols-2', 'xl:grid :xlgrid-cols-2 gap-2']">
            <div class="flex items-center gap-2">
              <i class="pi pi-star"></i>
              <span class="font-semibold text-gray-600">Habilidad:</span>
              <Tag :value="actividad.HABILIDAD" severity="secondary" class="text-sm"></Tag>
            </div>

            <div class="flex items-center gap-2">
              <i class="pi pi-calendar"></i>
              <span class="font-semibold text-gray-600">Fecha de actividad:</span>
              <span class="">{{ actividad.HORARIO_INICIO?.split?.(' ')?.[0] ?? '-' }}</span>
            </div>

            <div class="flex items-center gap-2">
              <i class="pi pi-clock"></i>
              <span class="font-semibold text-gray-600">Hora de inicio:</span>
              <span class="">{{ actividad.HORARIO_INICIO?.split?.(' ')?.[1] ?? '-' }}</span>
            </div>

            <div class="flex items-center gap-2">
              <i class="pi pi-clock"></i>
              <span class="font-semibold text-gray-600">Hora de termino:</span>
              <span class="">{{ actividad.HORARIO_TERMINO?.split?.(' ')?.[1] ?? '-' }}</span>
            </div>

            <div class="flex items-center gap-2">
              <i class="pi pi-hourglass"></i>
              <span class="font-semibold text-gray-600">Hrs. pedagogicas:</span>
              <span class="">{{ actividad.HORAS_PEDAGOGICAS }}</span>
            </div>
          </div>
        </div>
        <hr class="text-gray-200 my-2" />
        <div class="grid grid-cols-1 gap-4">
          <div class="flex flex-col">
            <span class="font-bold">
              <i class="pi pi-book"></i>
              Descripción</span>
            <Textarea variant="filled" v-model="actividad.DESCRIPCION" rows="8"
              class="w-full max-h-[10rem] text-sm xl:text-lg" style="resize: none" readonly />
          </div>
        </div>
      </template>
    </Card>
    <Card v-if="actividad.INDICADORES" class="bg-[#FAFAFA] col-span-4 xl:col-span-2">
      <template #title>
        <div class="flex gap-2 items-center">
          <i class="pi pi-chart-bar"></i>
          <span>Indicadores</span>
        </div>
        <hr class="text-gray-200" />
      </template>
      <template #content>
        <div class="flex flex-col">
          <!-- <span class="font-bold">Abreviatura de la habilidad</span> -->
          <!-- <InputText v-model="actividad.INDICADORES" placeholder="Indicador de medición de la actividad"
            :disabled="true"> </InputText> -->
          <template v-if="!indicadores || !indicadores.length">
            <div class="h-100">
              <div class="flex items-center justify-center flex-col space-y-2 h-100" role="status">
                <i class="pi pi-search text-indigo-300 text-5xl animate-paused" aria-hidden="true"></i>
                <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
                <p class="text-gray-500 text-sm text-semibold">Prueba agregando algunos cursos</p>
              </div>
            </div>
          </template>
          <Form v-if="indicadoresConValor" v-slot="{ reset }" @submit="registrarIndicador">
            <div
              class="flex flex-col justify-between gap-2 p-5 max-h-[20rem] overflow-y-auto my-5 bg-gray-100 rounded ">
              <template v-for="indicador in indicadoresConValor" :key="indicador.INDICADOR_ID">
                <div class="grid grid-cols-[5rem_1fr] items-center gap-2">
                  <FormField :initialValue="indicador.FRECUENCIA || 0">
                    <InputNumber variant="filled" :name="indicador.INDICADOR_ID" class="me-2" mode="decimal" showButtons
                      :min="0" :max="5" fluid
                      :disabled="indicador.FRECUENCIA !== null && indicador.FRECUENCIA !== '' && indicador.FRECUENCIA != 0" />
                  </FormField>

                  <span class="text-sm xl:text-sm">{{ indicador.INDICADOR }}</span>
                </div>
                <hr class="text-gray-200" />
              </template>
            </div>

            <div class="flex items-center justify-end">
              <!-- <Button @click="reset" class="p-button-text p-button-rounded p-button-secondary hover:bg-gray-200"
                icon="pi pi-refresh" /> -->
              <Button type="submit" class="btn-primary" variant="outlined" label="Registrar" icon="pi pi-upload" />
            </div>
          </Form>
        </div>
      </template>
    </Card>
    <Card class="mt-4 border border-gray-100 col-span-4">
      <template #title>
        <div class="flex items-center justify-start gap-2">
          <i class="pi pi-graduation-cap"></i>
          <span class="">Integrantes</span>
        </div>
      </template>
      <template #content>
        <DataTable v-if="asistencia?.length" :value="asistencia" paginator :rows="5"
          :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem" dataKey="USUARIO_ID"
          paginatorTemplate=" FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink RowsPerPageDropdown"
          currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} participantes">
          <template #header>
            <div class="flex justify-between items-center">
              <h4 class="font-semibold text-gray-600">Asistencia registrada</h4>
              <!-- <span class="text-lg font-semibold text-gray-500">Total : {{ asistencia.length }}</span> -->
            </div>
          </template>
          <template #empty>
            <div class="flex items-center justify-center flex-col space-y-2 h-[12rem]" role="status">
              <i class="pi pi-search text-indigo-300 text-5xl animate-paused" aria-hidden="true"></i>
              <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
              <p class="text-gray-500 text-sm text-semibold">Prueba añadiendo integrantes al curso</p>
            </div>
          </template>
          <Column header="Nombre">
            <template #body="{ data }"> {{ data.NOMBRES }} {{ data.PRIMER_APELLIDO }} </template>
          </Column>
          <Column field="DESCRIPCION" header="Estado"></Column>
          <!-- <Column header="Acciones">
            <template #body="{ data }">
              <div class="flex gap-2">
                <Button class="p-button-rounded p-button-text p-button-secondary hover:bg-gray-200" icon="pi pi-search"></Button>
              </div>
            </template>
          </Column> -->
        </DataTable>

        <DataTable ref="dt" v-else v-model:selection="selectEstudiantes" :value="miembros.Alumnos" size="small"
          tableStyle="min-width: 50rem" dataKey="USUARIO_ID">
          <template #header>
            <div class="flex justify-between gap-2">
              <div class="space-x-4">
                <Button class="btn-secondary" label="Limpiar" icon="pi pi-filter-slash"
                  @click="limpiarCheckbox"></Button>
                <Button class="btn-secondary" label="Marcar asistencia" icon="pi pi-check-square"
                  @click="marcarAsistenciaGlobal" :disabled="buttonDisable"></Button>
              </div>
            </div>
          </template>
          <template #empty>
            <div class="flex items-center justify-center flex-col space-y-2 h-[12rem]" role="status">
              <i class="pi pi-search text-indigo-300 text-5xl animate-paused" aria-hidden="true"></i>
              <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
              <p class="text-gray-500 text-sm text-semibold">Prueba añadiendo integrantes al curso</p>
            </div>
          </template>
          <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
          <Column header="Nombre">
            <template #body="{ data }"> {{ data.NOMBRES }} {{ data.PRIMER_APELLIDO }} </template>
          </Column>
          <Column field="ESTADO" header="Estado"></Column>
          <!-- <Column header="Acciones">
            <template #body="{ data }">
              <div class="flex gap-2">
                <Button class="p-button-rounded p-button-text p-button-secondary" icon="pi pi-check-square"></Button>
                <Button class="p-button-rounded p-button-text p-button-secondary" icon="pi pi-search"></Button>
              </div>
            </template>
          </Column> -->
        </DataTable>
      </template>
    </Card>
    <Card class="bg-gray-100 mt-4 col-span-4">
      <template #title>
        <Form ref="editor" @submit="agregarComentario" :initialValue="{ content: '' }">
          <div class="flex flex-col gap-2">
            <Editor name="content" editorStyle="height: 320px" />
            <Button type="submit" class="ml-auto btn-secondary" label="Subir comentario" icon="pi pi-upload"></Button>
          </div>
        </Form>
        <hr class="text-gray-300" />
      </template>
      <template #content>
        <div class="flex items-center gap-2">
          <i class="pi pi-comment"></i>
          <span class="text-lg">Comentarios</span>
        </div>
      </template>
    </Card>
  </div>
</template>
