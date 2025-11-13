<script setup>
// VARIABLES GLOBALES
import z from 'zod'
import { ref, computed } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
// COMPONENTES
import Message from 'primevue/message'
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
import InputGroup from 'primevue/inputgroup'
import Dialog from 'primevue/dialog'

// COMPONENTES PRIME
import InputText from 'primevue/inputtext'
import DatePicker from 'primevue/datepicker'

// COMPOSABLES
import { useDateFormatter } from '@/composable/use_date_formatter'
import { useCursosStore } from '@/stores/cursos'

const useCursos = useCursosStore()
const { insertarCursos, recargarCursos } = useCursos

const formCursos = ref(null)
const cursosAgregados = ref([])
const botonIngresar = ref(false)
const showCursosError = ref(false)
const institucionBloqueada = ref(false)
const institucionSelected = ref(null)
const niveles = ref([
  { label: 'TERCERO', value: 'TERCERO' },
  { label: 'CUARTO', value: 'CUARTO' },
])
const { formatYear } = useDateFormatter()
const emit = defineEmits(['update:modelValue'])
const props = defineProps({ modelValue: Boolean })

const schema = z
  .object({
    institucionCurso: z.string().min(1, { message: 'Seleccione una institución' }),
    seccionCurso: z.string().min(2, { message: 'Minimo 2 caracteres' }),
    nivelCurso: z.string().min(1, { message: 'Campo obligatorio' }),
    anioCurso: z.date({ message: 'Debe ser una fecha valida' }),
  })
  .superRefine((val, ctx) => {
    // Normalizar el texto
    const nuevaDescripcion = val.seccionCurso.trim().toLowerCase()

    const existe = cursosAgregados.value.some((c) => c.descripcion.trim().toLowerCase() === nuevaDescripcion)

    if (existe) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Ya existe un curso con esta descripción',
        path: ['seccionCurso'],
      })
    }
  })
const resolver = zodResolver(schema)

const internalVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const añadirCurso = ({ valid, values }) => {
  if (!valid) return
  const cursoEstructura = {
    institucion: parseInt(values.institucionCurso),
    descripcion: values.seccionCurso,
    nivel: values.nivelCurso,
    anio: formatYear(values.anioCurso),
  }
  cursosAgregados.value.push(cursoEstructura)
  botonIngresar.value = true
  const institucionActual = values.institucionCurso
  formCursos.value?.reset()

  formCursos.value?.setFieldValue('institucionCurso', institucionActual)
  institucionBloqueada.value = true
}

const uploadCursos = async () => {
  if (cursosAgregados.value.length === 0) {
    showCursosError.value = true
    return
  }
  try {
    const json = { ...cursosAgregados.value }
    await insertarCursos(json)
  } catch (error) {
    console.log(error)
  } finally {
    await recargarCursos(institucionSelected.value)
    formCursos.value?.reset()
    cursosAgregados.value = []
    internalVisible.value = false
  }
}

const removeCurso = (index) => {
  cursosAgregados.value.splice(index, 1)
}
</script>

<template>
  <Dialog v-model:visible="internalVisible" :draggable="false" modal header="Agregar Cursos">
    <Form :resolver="resolver" ref="formCursos" @submit="añadirCurso">
      <Message severity="info" class="mt-4"> Puedes vincular más de un <b>curso</b> a la misma institución. </Message>
      <div class="grid grid-col-1 gap-2 xl:grid xl:grid-cols-2 mt-2">
        <!-- INSTITUCION DEL USUARIO -->
        <FormField v-slot="$field" name="institucionCurso" class="flex flex-col gap-2 xl:col-span-2" initialValue="">
          <span class="font-semibold">Seleccionar institución</span>
          <SelectGeneralidades v-model="institucionSelected" type="instituciones" :disabled="cursosAgregados.length > 0"> </SelectGeneralidades>
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- DESCRIPCIÓN DE LA INSERCCIÓN -->
        <FormField v-slot="$field" name="seccionCurso" class="flex flex-col gap-2 xl:col-span-1" initialValue="">
          <span class="font-semibold">Sección</span>
          <InputText variant="filled" placeholder="Sección eje: 3A, 4A"></InputText>
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- AÑO DEL CURSO -->
        <FormField v-slot="$field" name="anioCurso" class="flex flex-col gap-2 xl:col-span-1" initialValue="">
          <span class="font-semibold">Año</span>
          <DatePicker variant="filled" view="year" dateFormat="yy" placeholder="Vigencia" defaultValue="" :minDate="new Date(new Date().getFullYear(), 0, 1)" />
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- NIVEL DEL CURSO -->
        <FormField v-slot="$field" name="nivelCurso" class="flex flex-col gap-2 xl:col-span-2" initialValue="">
          <span class="font-semibold">Nivel de Curso</span>
          <Select :options="niveles" optionLabel="label" optionValue="value" placeholder="Ejemplo: Tercero, Cuarto" variant="filled"></Select>
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>
      </div>
      <div class="flex mt-5 w-full justify-end">
        <Button type="submit" label="Agregar a la lista" class="btn-secondary" icon="pi pi-upload"></Button>
      </div>
    </Form>
    <Card class="bg-[#FAFAFA] mt-4">
      <template #title>
        <span class="font-semibold">Cursos Añadidos</span>
      </template>
      <template #content>
        <div class="grid grid-col-1">
          <template v-if="cursosAgregados.length === 0">
            <Message v-if="showCursosError" severity="error" class="mb-3"> Debe agregar al menos un curso para continuar con el registro. </Message>
            <div v-else class="flex flex-col justify-center items-center space-y-2">
              <i class="pi pi-search text-gray-400 text-5xl animate-pulse" aria-hidden="true"></i>
              <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
              <p class="text-gray-500 text-sm text-semibold">Prueba agregando cursos a la institución</p>
            </div>
          </template>
          <div class="flex flex-col gap-2">
            <template v-for="(curso, index) in cursosAgregados" :key="index">
              <InputGroup>
                <InputText :value="curso.descripcion" variant="filled" placeholder="Valor nuevo contacto" class="w-full" readonly />
                <Button icon="pi pi-times" class="btn-danger" @click="removeCurso(index)" />
              </InputGroup>
            </template>
          </div>
        </div>
      </template>
    </Card>
    <div class="flex justify-end mt-4">
      <Button class="btn-primary" label="Ingresar Cursos" icon="pi pi-plus" @click="uploadCursos" :disabled="!cursosAgregados.length"></Button>
    </div>
  </Dialog>
</template>
