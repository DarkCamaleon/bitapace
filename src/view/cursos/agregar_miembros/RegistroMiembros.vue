<script setup>
// VARIABLES GLOBALES
import z from 'zod'
import { storeToRefs } from 'pinia'
import { ref, computed, onMounted, watch } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
// COMPONENTES PRIME
import Tag from 'primevue/tag'
import Dialog from 'primevue/dialog'
import Select from 'primevue/select'
import Avatar from 'primevue/avatar'
import Message from 'primevue/message'
import Skeleton from 'primevue/skeleton'

// COMPONENTES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
// COMPOSABLES
import { getInitials } from '@/composable/use_initials'
import { useInstitucionesStore } from '@/stores/instituciones'
import { useCursosStore } from '@/stores/cursos'

const useInstituciones = useInstitucionesStore()
const { miembrosInstitucion } = useInstituciones
const { miembros } = storeToRefs(useInstituciones)
const useCursos = useCursosStore()
const { miembrosAgregables, agregarMiembros } = useCursos
const { miembrosDisponibles } = storeToRefs(useCursos)

const contador = ref(0)
const estado = ref('idle')
const errorMessage = ref('')
const miembrosAgregados = ref([])
const miembroSelected = ref(null)
const formMiembros = ref(null)

const emit = defineEmits(['update:modelValue'])
const props = defineProps({ modelValue: Boolean, data: Object })
const internalVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

onMounted(async () => {
  estado.value = 'loading'
  await miembrosAgregables(props.data.CURSO_ID, props.data.INSTITUCION_ID)
  estado.value = 'finish'
})

const schema = z.object({
  miembro: z
    .object({
      USUARIO_ID: z.string(),
      NOMBRES: z.string(),
      PRIMER_APELLIDO: z.string(),
      SEGUNDO_APELLIDO: z.string(),
      ROL_ID: z.string(),
      NOMBRE_ROL: z.string(),
    })
    .nullable()
    .refine((val) => val != null, {
      message: 'Debe seleccionar un usuario.',
    }),
})

const resolver = zodResolver(schema)

const removeUser = (index) => {
  miembrosAgregados.value.splice(index, 1)
  contador.value--
}

watch(
  () => miembroSelected,
  async (newValue) => {
    if (newValue) {
    }
  },
)

const seleccionarMiembro = ({ valid }) => {
  if (!valid) return
  contador.value++
  if (!contador.value <= 6) {
    if (miembrosAgregados.value.some((u) => u.USUARIO_ID === miembroSelected.value.USUARIO_ID)) {
      errorMessage.value = 'No puedes agregar el mismo integrantes dos veces.'
      formMiembros.value.reset()
      return
    }
    errorMessage.value = ''
    miembrosAgregados.value.push(miembroSelected.value)
    formMiembros.value.reset()
  } else {
    errorMessage.value = 'No puedes agregar más de 6 integrantes a la vez.'
  }
}

const addMembers = async () => {
  try {
    const json = miembrosAgregados.value.map((element) => ({
      curso: parseInt(props.data.CURSO_ID),
      usuario: parseInt(element.USUARIO_ID),
    }))
    await agregarMiembros(json)
    internalVisible.value = false
  } catch (error) {
    console.log(error)
  }
}
</script>

<template>
  <Dialog v-model:visible="internalVisible" :draggable="false" modal header="Agregar participantes" class="w-[40rem]">
    <div class="flex flex-col gap-2">
      <Form v-slot="{ reset }" ref="formMiembros" :resolver="resolver" @submit="seleccionarMiembro">
        <Message severity="info" class="mt-2 mb-4"> Puede agregar más de un participante a la vez.</Message>
        <div class="flex gap-2">
          <FormField v-slot="$field" name="miembro" class="flex flex-col gap-2 col-span-2 flex-1" :initialValue="null">
            <Select variant="filled" v-model="miembroSelected" :options="miembrosDisponibles" filter optionLabel="NOMBRES" placeholder="Seleccione un usuario" class="w-full flex-1">
              <template #value="slotProps">
                <div v-if="slotProps.value" class="flex items-center">
                  <div>{{ slotProps.value.NOMBRES }} {{ slotProps.value.APELLIDOS }}</div>
                </div>
                <span v-else>{{ slotProps.placeholder }}</span>
              </template>
              <template #option="slotProps">
                <div class="flex items-center gap-2">
                  <Avatar :label="getInitials({ nombre: slotProps.option.NOMBRES, apellido: slotProps.option.PRIMER_APELLIDO })" class="mr-2" style="background-color: #ece9fc; color: #2a1261" shape="circle" />
                  <div class="font-semibold">{{ slotProps.option.NOMBRES }} {{ slotProps.option.PRIMER_APELLIDO }} {{ slotProps.option.SEGUNDO_APELLIDO }}</div>
                  <Tag class="w-auto self-start" severity="secondary" :value="slotProps.option.NOMBRE_ROL"></Tag>
                </div>
              </template>
            </Select>
            <Message v-if="$field.error" severity="error" variant="simple"
              >getInitials({ nombres: slotProps.option.NOMBRES, apellido: slotProps.option.PRIMER_APELLIDO })
              {{ $field.error.message }}
            </Message>
          </FormField>
          <Button type="submit" class="btn-secondary shrink-0" icon="pi pi-plus"></Button>
        </div>
      </Form>

      <Transition name="fade">
        <Message v-if="errorMessage" severity="warn" variant="simple" :closable="false" class="w-full text-center !mt-1 !p-1 !text-sm">
          {{ errorMessage }}
        </Message>
      </Transition>

      <div v-if="miembrosAgregados" class="bg-gray-100 rounded-lg overflow-y-auto">
        <template v-for="(user, index) in miembrosAgregados" key="index">
          <div class="flex items-center border border-gray-300 rounded-2xl p-2 mx-2 mt-3 mb-3">
            <Avatar :label="getInitials({ nombres: user.NOMBRES, apellido: user.PRIMER_APELLIDO })" class="mr-2 w-13 h-13 text-lg" style="background-color: #ece9fc; color: #2a1261" shape="circle" />
            <div class="flex flex-col">
              <span class="font-bold">{{ user.NOMBRES }} {{ user.PRIMER_APELLIDO }}</span>
              <Tag class="w-auto self-start" severity="info" :value="user.NOMBRE_ROL"></Tag>
            </div>
            <Button class="btn-danger ml-auto" icon="pi pi-times" @click="removeUser(index)"></Button>
          </div>
        </template>
      </div>
      <Button v-if="miembrosAgregados && miembrosAgregados.length > 0" class="btn-primary ml-auto mt-3" label="Añadir miembros" icon="pi pi-plus" @click="addMembers" />
    </div>
  </Dialog>
</template>
