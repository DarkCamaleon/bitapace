<script setup>
// VARIABLES
import { ref, watch } from 'vue'
// COMPONENTES PRIME
import Message from 'primevue/message'
import DatePicker from 'primevue/datepicker'

// COMPONENTES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
import { instance } from '@/composable/axios_instance'

const cursos = ref([])
const isInstitutes = ref(false)
const institucionSelected = ref(null)
const today = new Date()

const formValues = ref({
  perfilUsuario: '',
  fechaInicio: '',
  fechaFin: '',
  institucionUsuario: '',
  cursoInstitucion: '',
})

defineExpose({
  getValues: () => formValues.value,
})

watch(
  () => formValues.value.perfilUsuario,
  (nuevo, viejo) => {
    const grupoConInstitucion = ['3', '4', '5']

    if (!grupoConInstitucion.includes(nuevo)) {
      formValues.value.institucionUsuario = ''
      formValues.value.cursoInstitucion = ''
      institucionSelected.value = false
      cursos.value = []
      isInstitutes.value = false
      return
    }

    isInstitutes.value = true

    if (['4', '5'].includes(nuevo) && formValues.value.institucionUsuario) {
      cargarCursos(formValues.value.institucionUsuario)
    }

    if (nuevo === '3') {
      institucionSelected.value = false
      cursos.value = []
    }
  },
)

async function cargarCursos(idInstitucion) {
  try {
    institucionSelected.value = true
    const response = await instance('Instituciones/Cursos/', {
      method: 'GET',
      params: { institucion: parseInt(idInstitucion) },
    })
    cursos.value = response.data.message || []
    institucionSelected.value = true
  } catch (error) {
    console.error('Error al cargar cursos:', error)
  }
}

watch(
  () => formValues.value.institucionUsuario,
  async (nuevo) => {
    if (!nuevo) {
      institucionSelected.value = false
      cursos.value = []
      return
    }

    if (['4', '5'].includes(formValues.value.perfilUsuario)) {
      await cargarCursos(nuevo)
    } else {
      institucionSelected.value = false
      cursos.value = []
    }
  },
)
</script>

<template>
  <Card class="bg-[#FAFAFA]">
    <template #title>
      <span class="font-semibold">Información de Institución</span>
      <hr class="text-gray-200" />
    </template>
    <template #content>
      <Message severity="info" class="my-5">
        <p>
          La institución solo estara disponible para los perfiles <b>Estudiante</b>, <b>Docente</b> y
          <b>Contraparte</b>
        </p>
      </Message>
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-2">
        <!-- PERFIL DEL USUARIO (ROL) -->
        <FormField v-slot="$field" name="perfilUsuario" class="flex flex-col gap-2 xl:col-span-2" initialValue="">
          <span for="perfilUsuario" class="font-semibold">Seleccionar perfil del usuario</span>
          <SelectGeneralidades v-model="$field.value" @update:modelValue="formValues.perfilUsuario = $field.value" type="perfiles"> </SelectGeneralidades>
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- FECHA INICIO DE PERFIL -->
        <FormField v-slot="$field" name="fechaInicio" class="flex flex-col gap-2 xl:col-span-1" initialValue="">
          <span class="font-semibold">Inicio de vigencia</span>
          <DatePicker inputClass="w-full" v-model="$field.value" variant="filled" :minDate="today" dateFormat="dd/mm/yy" placeholder="Seleccione fecha de inicio" @update:modelValue="formValues.fechaInicio = $field.value" />
          <Message v-if="$field.error" severity="error" variant="simple">
            {{ $field.error.message }}
          </Message>
        </FormField>

        <!-- FECHA DE TERMINO DE PERFIL OPCIONAL -->
        <FormField v-slot="$field" name="fechaFin" class="flex flex-col gap-2 xl:col-span-1" :initialValue="null">
          <span class="font-semibold">Término de vigencia (opcional)</span>
          <DatePicker inputClass="w-full" v-model="$field.value" variant="filled" :minDate="formValues.fechaInicio || today" dateFormat="dd/mm/yy" placeholder="Seleccione la fecha de término" @update:modelValue="formValues.fechaFin = $field.value" />
          <Message v-if="$field.error" severity="error" variant="simple">
            {{ $field.error.message }}
          </Message>
        </FormField>

        <!-- INSTITUCION DEL USUARIO -->
        <FormField v-if="isInstitutes" v-slot="$field" name="institucionUsuario" class="flex flex-col gap-2" initialValue="">
          <span class="font-semibold">Seleccionar institución</span>
          <SelectGeneralidades v-model="$field.value" @update:modelValue="formValues.institucionUsuario = $field.value" type="instituciones"> </SelectGeneralidades>
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- CURSOS ASOCIADOS A LA INSTITUCIÓN -->
        <FormField v-if="institucionSelected" v-slot="$field" name="cursoInstitucion" class="flex flex-col gap-2">
          <span class="font-bold">Cursos</span>
          <Select v-model="$field.value" :options="cursos" variant="filled" optionLabel="DESCRIPCION" optionValue="CURSO_ID" placeholder="Seleccione el curso" @update:modelValue="formValues.cursoInstitucion = $field.value"></Select>
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>
      </div>
    </template>
  </Card>
</template>
