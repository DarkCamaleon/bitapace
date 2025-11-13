<script setup>
//VARIABLES GLOBALES
import { z } from 'zod'
import { ref, watch } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { usePersonalStore } from '@/stores/personal'
//COMPONENTES PRIME
import Message from 'primevue/message'
import Skeleton from 'primevue/skeleton'
import InputText from 'primevue/inputtext'
import Divider from 'primevue/divider'
import DatePicker from 'primevue/datepicker'

//COMPONENTES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
//COMPOSABLES

//VARIABLES

const usePersonal = usePersonalStore()
const { actualizarDatosUsuario, refrescarUsuario } = usePersonal

const props = defineProps({ value: { type: Object }, cargarUsuario: Function })

const formRef = ref(null)
const isEditing = ref(false)
const nacionalidadSelected = ref(null)
const generoSelected = ref(null)
const today = new Date()
const maxDate = new Date(today.getFullYear() - 15, today.getMonth(), today.getDate())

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
  fechaNacimiento: z.preprocess(
    (val) => {
      if (!val) return null

      if (typeof val === 'string' && val.includes('/')) {
        const [day, month, year] = val.split('/')
        return new Date(`${year}-${month}-${day}T00:00:00`)
      }
      if (val instanceof Date) return val

      return null
    },
    z.union([z.date({ required_error: 'La fecha es obligatoria.' }), z.null().refine((v) => v !== null, { message: 'La fecha es obligatoria.' })]),
  ),
})

const resolver = zodResolver(schema)

async function submitForm() {
  if (formRef.value) {
    const result = await formRef.value.validate()
    await onSubmit(result)
  }
}
const formatDateSlash = (date) => {
  if (!date) return ''
  const d = new Date(date)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

const onSubmit = async ({ values, errors }) => {
  if (Object.keys(errors).length > 0) return
  try {
    const json = {
      usuario: props.value.usuario_id,
      rut: values.rutUsuario,
      ipe: values.ipeUsuario || null,
      fecha_nacimiento: formatDateSlash(values.fechaNacimiento),
      nacionalidad: values.nacionalidadUsuario,
      direccion: values.direccionUsuario,
      genero: values.generoUsuario,
    }

    await actualizarDatosUsuario(json)
    // await refrescarUsuario(props.value.usuario_id)
    await props.cargarUsuario(props.value.usuario_id)
  } catch (error) {
    console.error(error)
  }
}
</script>

<template>
  <section>
    <Card class="bg-[#FAFAFA]">
      <template #title>
        <div class="flex justify-between items-center mb-4">
          <div>
            <i class="pi pi-user me-2"></i>
            <span class="font-bold">Información de Usuario</span>
          </div>
          <template v-if="!isEditing">
            <Button label="Editar" icon="pi pi-pencil" class="btn-outline-secondary" @click="isEditing = true" />
          </template>

          <template v-else-if="isEditing">
            <div class="flex gap-2">
              <Button class="btn-outline-danger" size="small" icon="pi pi-times" @click="isEditing = false" />
              <Button @click="submitForm" class="btn-outline-primary" size="small" icon="pi pi-check" />
            </div>
          </template>

          <template v-else-if="isloading">
            <Skeleton height="2rem" width="6rem" class="mb-2" />
          </template>
        </div>
        <hr class="text-gray-200" />
      </template>
      <template #content>
        <Divider class="xl:hidden"></Divider>
        <!-- ESTRUCTURA EKELETON DE CARD CUANDO ES LOADING -->
        <div v-if="!value" class="grid grid-cols-1 gap-1">
          <div class="flex flex-col">
            <Skeleton height="0.5rem" width="19rem" class="mb-2"></Skeleton>
            <Skeleton height="0.5rem" width="25rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="1rem" width="10rem" class="mb-2"></Skeleton>
            <Skeleton height="0.5rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="0.5rem" width="15rem" class="mb-2"></Skeleton>
            <Skeleton height="0.5rem" width="20rem" cass="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="0.5rem" width="5rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" width="6rem" class="mb-2"></Skeleton>
          </div>
        </div>
        <!-- ESTRUCTURA EN MODO EDICIÓN -->
        <div v-else-if="isEditing">
          <Form ref="formRef" :resolver="resolver" @submit="onSubmit" class="grid grid-col-1 xl:grid xl:grid-cols-3 gap-4">
            <!-- RUT  DEL USUARIO -->
            <FormField v-slot="$field" name="rutUsuario" class="flex flex-col gap-2" :initialValue="value.rut || ''">
              <span for="rutUsuario" class="font-semibold">RUT</span>
              <InputText variant="filled" v-model="$field.value" placeholder="12.345.678-9" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!--  IPE DEL USUARIO -->
            <FormField v-if="value.ipe" v-slot="$field" name="ipeUsuario" class="flex flex-col gap-2" :initialValue="value.ipe || ''">
              <span for="ipeUsuario" class="font-semibold">IPE</span>
              <InputText variant="filled" placeholder="12.345.678-9" autocomplete="off" :disabled="!checked" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- NOMBRE COMPLETO DEL USUARIO -->
            <FormField v-slot="$field" name="nombresUsuario" class="flex flex-col gap-2" :initialValue="value.nombres || ''">
              <span class="font-semibold">Ingresar nombres</span>
              <InputText variant="filled" v-bind="$field" placeholder="Ingresa los nombres" autocomplete="off" :disabled="true" />
              <Message v-if="$field.error" severity="error" variant="simple">
                {{ $field.error.message }}
              </Message>
            </FormField>

            <!-- PRIMER APELLIDO DEL USUARIO -->
            <FormField v-slot="$field" name="primerApellido" class="flex flex-col gap-2" :initialValue="value.primer_apellido || ''">
              <span for="primerApellido" class="font-semibold">Ingresar primer apellido</span>
              <InputText variant="filled" placeholder="Primer apellido" autocomplete="off" :disabled="true" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- SEGUNDO APELLIDO DEL USUARIO -->
            <FormField v-slot="$field" name="segundoApellido" class="flex flex-col gap-2" :initialValue="value.segundo_apellido || ''">
              <span for="segundoApellido" class="font-semibold">Ingresar segundo apellido</span>
              <InputText variant="filled" placeholder="Segundo apellido" autocomplete="off" :disabled="true" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- NACIONALIDAD DEL USUARIO -->
            <FormField v-slot="$field" name="nacionalidadUsuario" class="flex flex-col gap-2" :initialValue="value.nacionalidad || ''">
              <span for="nacionalidadUsuario" class="font-semibold">Pais de origen</span>
              <SelectGeneralidades v-model="nacionalidadSelected" type="nacionalidad"> </SelectGeneralidades>
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- FECHA DE NACIMIENTO -->
            <FormField v-slot="$field" name="fechaNacimiento" class="flex flex-col gap-2" :initialValue="value.fecha_nacimiento ? value.fecha_nacimiento : null">
              <span class="font-semibold">Fecha nacimiento</span>
              <DatePicker inputClass="w-full" variant="filled" v-model="$field.value" :maxDate="maxDate" dateFormat="dd/mm/yy" placeholder="Ejemplo: 20/12/2005" />
              <Message v-if="$field.error" severity="error" variant="simple">
                {{ $field.error.message }}
              </Message>
            </FormField>

            <!-- DIRECCIÓN DEL USUARIO -->
            <FormField v-slot="$field" name="direccionUsuario" class="flex flex-col gap-2" :initialValue="value.direccion || ''">
              <span for="direccionUsuario" class="font-semibold">Dirección</span>
              <InputText variant="filled" placeholder="Direccion de donde reside" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- SEXO DEL USUARIO -->
            <FormField v-slot="$field" name="sexoUsuario" class="flex flex-col gap-2" :initialValue="value.sexo || ''">
              <span for="sexoUsuario" class="font-semibold">Sexo</span>
              <InputText variant="filled" placeholder="ej: Femenino, Masculino" autocomplete="off" :disabled="true" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- GÉNERO DEL USUARIO -->
            <FormField v-slot="$field" name="generoUsuario" class="flex flex-col gap-2" :initialValue="value.genero || ''">
              <span for="generoUsuario" class="font-semibold">Género</span>
              <SelectGeneralidades v-model="generoSelected" type="generos"></SelectGeneralidades>
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>
          </Form>
        </div>

        <!-- ESTRUCTURA EN VISTA PLANA -->
        <div v-else class="grid grid-cols-1 xl:grid xl:grid-cols-3 gap-5">
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">Nombre: </span>
            <span class="font-medium xl:text-lg">
              {{ value.nombres }}
              {{ value.primer_apellido }}
              {{ value.segundo_apellido }}
            </span>
          </div>
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">RUT :</span>
            <span class="font-medium xl:text-lg">
              {{ value.rut }}
            </span>
          </div>
          <div v-if="value.ipe" class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">IPE :</span>
            <span class="font-medium xl:text-lg">
              {{ value.ipe }}
            </span>
          </div>
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">Nacionalidad: </span>
            <span class="font-medium xl:text-lg">
              {{ value.nacionalidad }}
            </span>
          </div>
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">Fecha de nacimiento:</span>
            <span class="font-medium xl:text-lg">{{ value.fecha_nacimiento }}</span>
          </div>
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">Edad: </span>
            <span class="font-medium xl:text-lg">{{ value.edad }}</span>
          </div>
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">Dirección: </span>
            <span class="font-medium xl:text-lg">{{ value.direccion }}</span>
          </div>
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">Sexo: </span>
            <span class="font-medium xl:text-lg">{{ value.sexo }}</span>
          </div>
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">Género: </span>
            <span class="font-medium xl:text-lg">{{ value.genero }}</span>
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
