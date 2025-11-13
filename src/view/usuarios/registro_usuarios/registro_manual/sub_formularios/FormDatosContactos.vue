<script setup>
// VARIABLES GLOBALES
import { z } from 'zod'
import { ref, watch } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
// COMPONENTES PRIME
import Message from 'primevue/message'
import InputText from 'primevue/inputtext'
import InputGroup from 'primevue/inputgroup'
// COMPONENTES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'

const contactoSeleccionado = ref(null)
const contactosAgregados = ref([])
const formContactos = ref()

defineProps({
  showError: {
    type: Boolean,
    default: false,
  },
})

const schema = z.preprocess(
  (data) => {
    if (!data || !data.tipoContacto || ![1, 2, 3, 4, 5, '1', '2', '3', '4', '5'].includes(data.tipoContacto)) {
      throw new z.ZodError([
        {
          code: z.ZodIssueCode.custom,
          path: ['tipoContacto'],
          message: 'Debe seleccionar un tipo de contacto válido.',
        },
      ])
    }
    return data
  },
  z
    .discriminatedUnion('tipoContacto', [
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
    .superRefine((val, ctx) => {
      if (contactosAgregados.value.some((c) => c.contacto === val.valorContacto)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Ya existe un contacto con este valor',
          path: ['valorContacto'],
        })
      }
    }),
)
const resolver = zodResolver(schema)

watch(contactoSeleccionado, (newValue, oldValue) => {
  if (newValue != oldValue) {
    formContactos.value.reset?.valorContacto
  }
})

const onSubmit = async ({ valid, values }) => {
  if (!valid) return
  try {
    const contactoEstructura = {
      tipo_contacto: values.tipoContacto,
      contacto: values.valorContacto,
    }

    contactosAgregados.value.push(contactoEstructura)
    formContactos.value.reset()
  } catch (error) {}
}

const removeContacto = (index) => {
  contactosAgregados.value.splice(index, 1)
}

function resetContactos() {
  contactosAgregados.value = []
  contactoSeleccionado.value = null
  formContactos.value?.reset?.()
}

defineExpose({
  contactosAgregados,
  resetContactos,
})
</script>

<template>
  <div class="flex flex-col gap-4 xl:grid xl:grid-cols-2">
    <Card class="bg-[#FAFAFA]">
      <template #title>
        <span class="font-semibold">Contactos añadidos</span>
        <hr class="text-gray-200" />
      </template>
      <template #content>
        <template v-if="contactosAgregados.length === 0">
          <Message v-if="showError" severity="error" class="mb-3"> Debe agregar al menos un contacto para continuar con el registro. </Message>
          <div v-else class="flex flex-col justify-center items-center mt-9 space-y-2">
            <i class="pi pi-search text-gray-400 text-5xl animate-pulse" aria-hidden="true"></i>
            <span class="font-bold text-gray-700">No encontramos nada por aquí...</span>
            <p class="text-gray-500 text-sm text-semibold">Prueba agregando contactos al usuario</p>
          </div>
        </template>
        <div class="max-h-[15rem] overflow-y-auto animate-ease-in flex flex-col gap-2">
          <template v-if="contactoSeleccionado" v-for="(contacto, index) in contactosAgregados" :key="index">
            <InputGroup>
              <InputText v-model="contacto.contacto" variant="filled" placeholder="Valor nuevo contacto" class="w-full" />
              <Button icon="pi pi-times" class="btn-danger" @click="removeContacto(index)" />
            </InputGroup>
          </template>
        </div>
      </template>
    </Card>
    <Card class="bg-[#FAFAFA]">
      <template #title>
        <span class="font-semibold">Contactos</span>
        <hr class="text-gray-200" />
      </template>
      <template #content>
        <Form ref="formContactos" v-slot="{ reset }" :resolver="resolver" @submit="onSubmit">
          <div class="gird grid-cols-1 space-y-2">
            <FormField v-slot="$field" name="tipoContacto" initialValue="" class="flex flex-col gap-2">
              <span class="font-bold">Tipo de contacto</span>
              <SelectGeneralidades v-model="contactoSeleccionado" type="contactos"> </SelectGeneralidades>
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <FormField v-slot="$field" name="valorContacto" initialValue="" class="flex flex-col gap-2">
              <span class="font-bold">Tipo de contacto</span>
              <InputText variant="filled" placeholder="Valor nuevo contacto" class="w-full" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>
            <Button type="submit" class="btn-secondary w-full" label="Añadir contacto"></Button>
          </div>
        </Form>
      </template>
    </Card>
  </div>
</template>
