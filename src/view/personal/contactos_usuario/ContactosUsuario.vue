<script setup>
// VARIABLES GLOBALES
import { ref, watch } from 'vue'
import { z } from 'zod'
import { zodResolver } from '@primevue/forms/resolvers/zod'
// COMPONENTES PRIME
import Message from 'primevue/message'
import InputText from 'primevue/inputtext'
import Skeleton from 'primevue/skeleton'
import InputGroup from 'primevue/inputgroup'
import InputGroupAddon from 'primevue/inputgroupaddon'

// COMPONENTES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
// import { asyncComputed } from '@vueuse/core'
import { executeAxios } from '@/composable/use_axios'
// COMPOSABLES

// variables
const contactoSeleccionado = ref(null)

watch(contactoSeleccionado, (nuevo) => {
  console.log('SelectGeneralidades retorna:', nuevo)
})
const schema = z.discriminatedUnion('tipoContacto', [
  // VALIDADOR DEL CORREO Institucional
  z.object({
    tipoContacto: z.union([z.literal(1), z.literal('1')]),
    valorContacto: z.string().email({ message: 'Debe ser un correo valido.' }),
  }),
  // VALIDADOR DEL CORREO PERSONAL
  z.object({
    tipoContacto: z.union([z.literal(2), z.literal('2')]),
    valorContacto: z.string().email({ message: 'Debe ser un correo valido.' }),
  }),
  // VALIDADOR DEL TELEFONO
  z.object({
    tipoContacto: z.union([z.literal(3), z.literal('3')]),
    valorContacto: z
      .string()
      .regex(/^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/, { message: 'Debe ser un número de teléfono válido.' })
      .max(11, { message: 'El número de teléfono es muy largo' }),
  }),
])
const resolver = zodResolver(schema)

const emit = defineEmits(['update:value', 'refreshUserData'])

const props = defineProps({
  value: { type: Array },
  user: { type: Object },
  isloading: { type: Boolean, default: false },
})

const addNewContact = async ({ valid, values }) => {
  if (!valid) return
  try {
    const data = [
      {
        usuario: props.user.usuario_id,
        tipo_contacto: values.tipoContacto,
        contacto: values.valorContacto,
      },
    ]
    const { message } = await executeAxios('Usuario/Contactos', { method: 'POST', data })
    emit('refreshUserData')
  } catch { }
}

const isEditing = ref(false)

// VEMOS SI EL VALOR DE VALUE CAMBIA
watch(
  () => props.value,
  (newValue, oldValue) => {
    isEditing.value = false
    if (newValue !== oldValue) {
      props.value = newValue
    }
  },
)
</script>

<template>
  <section class="grid grid-cols-2 gap-4">
    <Card>
      <template #title>
        <div class="flex justify-between">
          <div>
            <span class="font-bold"> Contactos Registrados </span>
          </div>
          <template v-if="!isEditing && !isloading && !value">
            <Button label="Editar" icon="pi pi-pencil" class="btn-outline-secondary" @click="isEditing = true" />
          </template>

          <template v-else-if="isEditing && !isloading">
            <div class="flex gap-2">
              <Button class="btn-outline-danger rounded-full" size="small" icon="pi pi-times"
                @click="isEditing = false" />
              <Button class="btn-outline-primary rounded-full" size="small" icon="pi pi-check" />
            </div>
          </template>

          <template v-else-if="isloading">
            <Skeleton height="2rem" width="6rem" class="mb-2" />
          </template>
        </div>
      </template>
      <template #content>
        <div v-if="!value">
          <div class="flex flex-col max-h-64 overflow-y-auto gap-4 pr-2 mt-9">
            <div class="flex flex-col">
              <Skeleton height="1rem" class="mb-2"></Skeleton>
              <Skeleton height="1rem" class="mb-2"></Skeleton>
            </div>
            <div class="flex flex-col">
              <Skeleton height="1rem" class="mb-2"></Skeleton>
              <Skeleton height="1rem" class="mb-2"></Skeleton>
            </div>
          </div>
        </div>

        <div v-else>
          <template v-if="value.length === 0">
            <div class="flex flex-col justify-center items-center mt-9">
              <i class="pi pi-search text-gray-400 text-5xl animate-bounce" aria-hidden="true"></i>
              <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
              <p class="text-gray-500 text-sm text-semibold">Prueba agregando contactos al usuario</p>
            </div>
          </template>
          <div v-else class="flex flex-col max-h-64 overflow-y-auto gap-4 pr-2">
            <template v-for="i in value" :key="i.CONTACTO_ID">
              <div class="flex flex-col">
                <label class="font-semibold text-sm text-gray-600">{{ i.DESCRIPCION }}</label>
                <InputGroup>
                  <InputGroupAddon>
                    <i :class="`pi ${i.ICONO_CONTACTO}`"></i>
                  </InputGroupAddon>
                  <InputText :value="i.VALOR" readonly />
                </InputGroup>
              </div>
            </template>
          </div>
        </div>
      </template>
    </Card>

    <!-- CARD FORMULARIO PARA AGREGAR CONTACTOS -->
    <Card>
      <template #title>
        <i class="pi pi-telegram me-2"></i>
        <span class="font-bold">Agregar Nuevo Contacto</span>
      </template>
      <template #content>
        <div class="flex flex-col mt-5">
          <Form v-slot="{ reset }" :resolver="resolver" @submit="addNewContact">
            <div class="flex flex-col gap-4">
              <FormField v-slot="$field" name="tipoContacto" initialValue="">
                <SelectGeneralidades v-model="contactoSeleccionado" type="contactos"> </SelectGeneralidades>
                <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
              </FormField>

              <FormField v-slot="$field" name="valorContacto" initialValue="">
                <InputText placeholder="Valor nuevo contacto" class="w-full" />
                <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
              </FormField>
            </div>
            <div class="grid grid-cols-2 gap-4 mt-4">
              <Button class="btn-danger" icon="pi pi-refresh" label="Descartar" @click="reset"></Button>
              <Button type="submit" class="btn-success" label="Guardar contacto"></Button>
            </div>
          </Form>
        </div>
      </template>
    </Card>
  </section>
</template>
