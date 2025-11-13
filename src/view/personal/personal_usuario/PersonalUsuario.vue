<script setup>
//VARIABLES GLOBALES
import { z } from 'zod'
import { ref, watch } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
//COMPONENTES PRIME
import Message from 'primevue/message'
import Skeleton from 'primevue/skeleton'
import InputText from 'primevue/inputtext'
import ToggleSwitch from 'primevue/toggleswitch'
//COMPONENTES

//COMPOSABLES
import { instance } from '@/composable/axios_instance'


const formRef = ref(null)
const isLoading = ref(false)
const isEditing = ref(false)
// Toggle
const checked = ref(false)

const schema = z.object({
  nombresUsuario: z
    .string()
    .min(3, { message: 'Debe contener al menos 5 caracteres' })
    .max(50, { message: 'Maximo 50 caracteres' })
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, { message: 'Solo letras y espacios permitidos.' })
    .optional(),
  rutUsuario: z
    .string()
    .regex(/^\d{1,2}\d{3}\d{3}-[\dkK]$/, { message: 'Formato de RUT inválido.' })
    .optional(),
  ipeUsuario: z
    .string()
    .regex(/^\d{1,2}\d{3}\d{3}-[\dkK]$/, { message: 'Formato de IPE inválido.' })
    .optional(),
  primerApellido: z.string().min(3, { message: 'Debe contener al menos 5 caracteres' }).max(50, { message: 'Maximo 50 caracteres' }).optional(),
  segundoApellido: z
    .string()
    .min(3, { message: 'Minimo 3 caracteres.' })
    .max(50, { message: 'Maximo 50 caracteres' })
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, { message: 'Solo letras y espacios permitidos.' })
    .optional(),
  nacionalidadUsuario: z.string().max(50, { message: 'Maximo 50 caracteres' }).optional(),
  direccionUsuario: z.string().optional(),
  sexoUsuario: z.string().optional(),
  generoUsuario: z.string().optional(),
})

const resolver = zodResolver(schema)
const emit = defineEmits(['refreshUserData'])

async function submitForm() {
  if (formRef.value) {
    const result = await formRef.value.validate()
    await onSubmit(result)
  }
}

const onSubmit = async ({ values, errors }) => {
  console.log('Formulario enviado con:', { values, errors })
  if (Object.keys(errors).length > 0) return
  try {
    const data = {
      usuario: props.value.usuario_id,
      rut: values.rutUsuario,
      ipe: values.ipeUsuario || null,
      nombres: values.nombresUsuario,
      primer_apellido: values.primerApellido,
      segundo_apellido: values.segundoApellido,
      nacionalidad: values.nacionalidadUsuario,
      direccion: values.direccionUsuario,
      sexo: values.sexoUsuario,
    }
    const { data: data2 } = await instance('Usuario/', { method: 'PUT', data })
    emit('refreshUserData')
  } catch (error) {
    console.error(error)
  } finally {
  }
}

const props = defineProps({
  value: {
    type: Object,
  },
  isloading: {
    type: Boolean,
    default: false,
  },
})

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
  <section>
    <Card>
      <template #title>
        <div class="flex justify-between">
          <div>
            <i class="pi pi-user me-2"></i>
            <span class="font-bold">Información de Usuario</span>
          </div>
          <template v-if="!isEditing && !isloading">
            <Button label="Editar" icon="pi pi-pencil" class="btn-outline-secondary" @click="isEditing = true" />
          </template>

          <template v-else-if="isEditing && !isloading">
            <div class="flex gap-2">
              <Button class="btn-outline-danger rounded-full" size="small" icon="pi pi-times"
                @click="isEditing = false" />
              <Button @click="submitForm" class="btn-outline-primary rounded-full" size="small" icon="pi pi-check" />
            </div>
          </template>

          <template v-else-if="isloading">
            <Skeleton height="2rem" width="6rem" class="mb-2" />
          </template>
        </div>
      </template>

      <template #subtitle> Datos principales del perfil de usuario.</template>

      <template #content>
        <!-- ESTRUCTURA EKELETON DE CARD CUANDO ES LOADING -->
        <div v-if="!value" class="grid grid-cols-3 gap-4 space-y-4">
          <div class="flex flex-col">
            <Skeleton height="1rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="1rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="1rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="1rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="1rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="1rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="1rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="1rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" class="mb-2"></Skeleton>
          </div>
        </div>
        <!-- ESTRUCTURA EN MODO EDICIÓN -->
        <div v-else-if="isEditing">
          <Form ref="formRef" :resolver="resolver" @submit="onSubmit" class="grid grid-cols-3 gap-4">
            <!-- NOMBRE COMPLETO DEL USUARIO -->
            <FormField v-slot="$field" name="nombresUsuario" class="flex flex-col gap-2"
              :initialValue="value.nombres || ''">
              <span class="font-semibold">Ingresar nombres</span>
              <InputText v-bind="$field" placeholder="Ingresa los nombres" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">
                {{ $field.error.message }}
              </Message>
            </FormField>

            <!-- RUT  DEL USUARIO -->
            <FormField v-slot="$field" name="rutUsuario" class="flex flex-col gap-2" :initialValue="value.rut || ''">
              <span for="rutUsuario" class="font-semibold">Rut del usuario</span>
              <InputText v-model="$field.value" placeholder="12.345.678-9" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!--  IPE DEL USUARIO -->
            <FormField v-if="value.ipe" v-slot="$field" name="ipeUsuario" class="flex flex-col gap-2"
              :initialValue="value.ipe || ''">
              <span for="ipeUsuario" class="font-semibold">IPE del usuario</span>
              <InputText placeholder="12.345.678-9" autocomplete="off" :disabled="!checked" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- PRIMER APELLIDO DEL USUARIO -->
            <FormField v-slot="$field" name="primerApellido" class="flex flex-col gap-2"
              :initialValue="value.primer_apellido || ''">
              <span for="primerApellido" class="font-semibold">Ingresar primer apellido</span>
              <InputText placeholder="Primer apellido" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- SEGUNDO APELLIDO DEL USUARIO -->
            <FormField v-slot="$field" name="segundoApellido" class="flex flex-col gap-2"
              :initialValue="value.segundo_apellido || ''">
              <span for="segundoApellido" class="font-semibold">Ingresar segundo apellido</span>
              <InputText placeholder="Segundo apellido" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- NACIONALIDAD DEL USUARIO -->
            <FormField v-slot="$field" name="nacionalidadUsuario" class="flex flex-col gap-2"
              :initialValue="value.nacionalidad || ''">
              <span for="nacionalidadUsuario" class="font-semibold">Nacionalidad</span>
              <InputText placeholder="Nacionalidad" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- DIRECCIÓN DEL USUARIO -->
            <FormField v-slot="$field" name="direccionUsuario" class="flex flex-col gap-2"
              :initialValue="value.direccion || ''">
              <span for="direccionUsuario" class="font-semibold">Dirección</span>
              <InputText placeholder="Direccion de donde reside" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- SEXO DEL USUARIO -->
            <FormField v-slot="$field" name="sexoUsuario" class="flex flex-col gap-2" :initialValue="value.sexo || ''">
              <span for="sexoUsuario" class="font-semibold">Sexo del usuario</span>
              <InputText placeholder="ej: Femenino, Masculino" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- GÉNERO DEL USUARIO -->
            <FormField v-slot="$field" name="generoUsuario" class="flex flex-col gap-2"
              :initialValue="value.nombre_social || ''">
              <span for="generoUsuario" class="font-semibold">Género</span>
              <InputText placeholder="Nombre social del usuario" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>
          </Form>
        </div>

        <!-- ESTRUCTURA EN VISTA PLANA -->
        <div v-else class="grid grid-cols-3 space-y-4">
          <div class="flex flex-col">
            <span class="text-lg font-medium">Nombre</span>
            <span class="font-bold">
              {{ value.nombres }}
              {{ value.primer_apellido }}
              {{ value.segundo_apellido }}
            </span>
          </div>
          <div class="flex flex-col">
            <span class="text-lg font-medium">RUT</span>
            <span class="font-bold">
              {{ value.rut }}
            </span>
          </div>
          <div v-if="value.ipe" class="flex flex-col">
            <span class="text-lg font-medium">IPE</span>
            <span class="font-bold">
              {{ value.ipe }}
            </span>
          </div>
          <div class="flex flex-col">
            <span class="text-lg font-medium">Nacionalidad</span>
            <span class="font-bold">
              {{ value.nacionalidad }}
            </span>
          </div>
          <div class="flex flex-col">
            <span class="text-lg font-medium"><i class="pi pi-calendar me-1"></i>Fecha de nacimiento</span>
            <span class="font-bold">{{ value.fecha_nacimiento }}</span>
          </div>
          <div class="flex flex-col">
            <span class="text-lg font-medium">Edad</span>
            <span class="font-bold">{{ value.edad }}</span>
          </div>
          <div class="flex flex-col">
            <span class="text-lg font-medium">Dirección</span>
            <span class="font-bold">{{ value.direccion }}</span>
          </div>
          <div class="flex flex-col">
            <span class="text-lg font-medium">Sexo</span>
            <span class="font-bold">{{ value.sexo }}</span>
          </div>
          <div class="flex flex-col">
            <span class="text-lg font-medium">Género</span>
            <span class="font-bold">{{ value.nombre_social }}</span>
          </div>
        </div>
      </template>

      <template #footer>
        <div class="flex justify-between mt-4">
          <div></div>
          <template v-if="value">
            <span class="text-gray-400"> Última fecha de modificación: {{ value.ultima_modificacion }} </span>
          </template>
          <template v-else>
            <Skeleton height="1rem" width="25rem" class="mb-2" />
          </template>
        </div>
      </template>
    </Card>
  </section>
</template>
