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
import { useContactosStore } from '@/stores/contactos'
import editarContacto from './editarContacto.vue'
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
import { instance } from '@/composable/axios_instance'
// COMPOSABLES

// variables
const useContactos = useContactosStore()
const { eliminarContactos } = useContactos

const visibleContacto = ref(false)
const contactoSeleccionado = ref(null)
const contactoEditar = ref(null)
const props = defineProps({
  value: { type: Array },
  user: { type: Object },
  cargarUsuario: Function,
  isloading: String,
})

const schema = z.discriminatedUnion('tipoContacto', [
  // VALIDADOR DEL CORREO Institucional
  z.object({
    tipoContacto: z.union([z.literal(1), z.literal('1')]),
    valorContacto: z.string().min(5, { message: 'El correo es demasiado corto' }).max(254, { message: 'El correo excede la longitud máxima permitida' }).email({ message: 'Debe ser un correo valido.' }),
  }),
  // VALIDADOR DEL CORREO PERSONAL
  z.object({
    tipoContacto: z.union([z.literal(2), z.literal('2')]),
    valorContacto: z.string().min(5, { message: 'El correo es demasiado corto' }).max(254, { message: 'El correo excede la longitud máxima permitida' }).email({ message: 'Debe ser un correo valido.' }),
  }),
  // VALIDADOR DEL TELEFONO
  z.object({
    tipoContacto: z.union([z.literal(3), z.literal('3')]),
    valorContacto: z
      .string()
      .regex(/^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/, { message: 'Debe ser un número de teléfono válido.' })
      .max(12, { message: 'El número de teléfono es muy largo' }),
  }),
  // VALIDADOR DEL WASAP
  z.object({
    tipoContacto: z.union([z.literal(4), z.literal('4')]),
    valorContacto: z
      .string()
      .min(1, { message: 'Contacto de telefono debe de tener 12 caracteres' })
      .max(12, { message: 'Contacto de telefono debe de maximo 12 caracteres' })
      .regex(/^\+569\d{8}$/, { message: 'Formato de whatsapp mal armado' }),
  }),
  // VALIDADOR DEL INSTA
  z.object({
    tipoContacto: z.union([z.literal(5), z.literal('5')]),
    valorContacto: z
      .string()
      .min(1, { message: 'El usuario no puede estar vacío' })
      .max(30, { message: 'El usuario no puede tener más de 30 caracteres' })
      .regex(/^[a-zA-Z0-9._]+$/, { message: 'Solo se permiten letras, números, puntos y guiones bajos' }),
  }),
])
const resolver = zodResolver(schema)

const emit = defineEmits(['update:value', 'refreshUserData'])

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
    await instance('Usuarios/Contactos', { method: 'POST', data })
    await props.cargarUsuario(props.user.usuario_id)
  } catch {}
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

const editContacto = (contacto) => {
  contactoEditar.value = contacto
  visibleContacto.value = true
}
const deleteContacto = async (contacto) => {
  try {
    eliminarContactos(contacto.CONTACTO_ID)
  } catch (error) {
    console.log(error)
  } finally {
    await props.cargarUsuario(props.user.usuario_id)
  }
}
</script>

<template>
  <Card class="bg-[#FAFAFA] col-span-2">
    <template #title>
      <div class="flex justify-between">
        <div>
          <span class="font-bold"> Contactos Registrados </span>
        </div>
      </div>
      <hr class="text-gray-200" />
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
                <InputGroupAddon>
                  <Button icon="pi pi-pen-to-square" class="p-button-secondary p-button-text" @click="editContacto(i)"></Button>

                  <Button icon="pi pi-trash" class="p-button-danger p-button-text" @click="deleteContacto(i)"></Button>
                </InputGroupAddon>
              </InputGroup>
            </div>
          </template>
        </div>
      </div>
    </template>
  </Card>

  <!-- CARD FORMULARIO PARA AGREGAR CONTACTOS -->
  <Card class="bg-[#FAFAFA] col-span-2">
    <template #title>
      <i class="pi pi-telegram me-2"></i>
      <span class="font-bold">Agregar Nuevo Contacto</span>
      <hr class="text-gray-200" />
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
              <InputText variant="filled" placeholder="Valor nuevo contacto" class="w-full" />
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

  <editarContacto v-if="contactoEditar" v-model="visibleContacto" :contacto="contactoEditar" :usuario="props.user.usuario_id"></editarContacto>
</template>
