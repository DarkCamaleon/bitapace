<script setup>
//VARIABLES GLOBALES
import { z } from 'zod'
import { watch, ref } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
//COMPONENTES PRIME
import { Divider } from 'primevue'
import Message from 'primevue/message'
import Skeleton from 'primevue/skeleton'
import InputText from 'primevue/inputtext'
import Tag from 'primevue/tag'
//COMPONENTES

//COMPOSABLES
import { instance } from '@/composable/axios_instance'
//VARIABLES
const formRef = ref()

const props = defineProps({
  value: Object,
})

const schema = z.object({
  correoInstitucional: z.email({ message: 'El correo no es válido' }).optional(),
  institucionUsuario: z.string().min(1, { message: 'La institución es requerida' }),
  perfilUsuario: z.string().min(1, { message: 'El perfil es requerido' }),
})

const resolver = zodResolver(schema)

async function onSubmit({ valid, values }) {
  if (!valid) return
  try {
    const data = {
      correoInstitucional: values.correoInstitucional,
      institucionUsuario: values.institucionUsuario,
      perfilUsuario: values.perfilUsuario,
    }

    const response = await instance('Usuario/', { method: 'PUT', data })

    if (error) {
      console.error(error)
      return
    }
  } catch (err) {
    console.error(err)
  }
}

async function submitForm() {
  if (formRef.value) {
    const result = await formRef.value.validate()
    if (result.valid) {
      await onSubmit(result)
    }
  }
}
const isEditing = ref(false)

// VEMOS SI EL VALOR DE VALUE CAMBIA
watch(
  () => props.value,
  (newValue, oldValue) => {
    isEditing.value = false
  },
  { inmediate: true },
)
</script>

<template>
  <Card class="bg-[#FAFAFA]">
    <template #title>
      <div class="flex items-center mb-4">
        <i class="pi pi-graduation-cap me-2"></i>
        <span class="font-bold">Información Académica</span>
      </div>
      <hr class="text-gray-200" />
    </template>
    <template #content>
      <Divider class="xl:hidden"></Divider>
      <!-- ESTRUCTURA EKELETON DE CARD CUANDO ES LOADING -->
      <div v-if="!value">
        <div class="grid grid-cols-1 gap-4">
          <div class="flex flex-col">
            <Skeleton height="0.5rem" width="20rem" class="mb-2"></Skeleton>
            <Skeleton height="0.5rem" width="5rem" class="mb-2"></Skeleton>
          </div>
          <div class="flex flex-col">
            <Skeleton height="1rem" width="10rem" class="mb-2"></Skeleton>
            <Skeleton height="0.5rem" class="mb-2"></Skeleton>
          </div>
        </div>
        <Divider class="w-full" />
        <div class="grid grid-cols-2">
          <div class="flex flex-col">
            <Skeleton height="0.5rem" width="10rem" class="mb-2"></Skeleton>
            <Skeleton height="1rem" class="mb-2"></Skeleton>
          </div>
        </div>
      </div>
      <!-- ESTRUCTURA EN VISTA PLANA -->
      <div v-else>
        <div class="grid grid-col-1 xl:grid xl:grid-cols-2 gap-2 space-y-4">
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">Instituciones registradas:</span>
            <Tag severity="secondary" :value="value.Institucion"></Tag>
          </div>
          <div class="flex gap-1">
            <span class="text-base xl:text-lg font-semibold">Perfil del usuario:</span>
            <span class="font-medium xl:text-lg">{{ value.rol }}</span>
          </div>
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex justify-between">
        <div></div>
        <template v-if="value">
          <!-- 
          
        <span class="text-gray-400"> Última fecha de modificación: {{ value.ultima_modificacion }} </span>
        -->
        </template>
        <template v-else>
          <Skeleton height="1rem" width="25rem" class="mb-2" />
        </template>
      </div>
    </template>
  </Card>
</template>
