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
//COMPONENTES

//COMPOSABLES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
import { executeAxios } from '@/composable/use_axios'
//VARIABLES
const formRef = ref()

const props = defineProps({
  value: Object,
  isloading: { type: Boolean, default: false },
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

    const { error, isLoading } = await executeAxios('Usuario/', { method: 'PUT', data })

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
  <section>
    <Card>
      <template #title>
        <div class="flex justify-between">
          <div>
            <i class="pi pi-graduation-cap me-2"></i>
            <span class="font-bold">Información Académica</span>
          </div>
          <!-- <template v-if="!isEditing && !isloading">
                        <Button label="Editar" icon="pi pi-pencil" class="btn-outline-secondary"
                            @click="isEditing = true" />
                    </template>

<template v-else-if="isEditing && !isloading">
                        <div class="flex gap-2">
                            <Button class="btn-outline-danger rounded-full" size="small" icon="pi pi-times"
                                @click="isEditing = false" />
                            <Button @click="submitForm" class="btn-outline-primary rounded-full" size="small"
                                icon="pi pi-check" />
                        </div>
                    </template>

<template v-else-if="isloading">
                        <Skeleton height="2rem" width="6rem" class="mb-2" />
                    </template> -->
        </div>
      </template>

      <template #subtitle>Detalles sobre tu institución y programa de estudios.</template>
      <template #content>
        <!-- ESTRUCTURA EKELETON DE CARD CUANDO ES LOADING -->
        <div v-if="!value">
          <div class="grid grid-cols-2 gap-4">
            <div class="flex flex-col">
              <Skeleton height="1rem" class="mb-2"></Skeleton>
              <Skeleton height="1rem" class="mb-2"></Skeleton>
            </div>
            <div class="flex flex-col">
              <Skeleton height="1rem" class="mb-2"></Skeleton>
              <Skeleton height="1rem" class="mb-2"></Skeleton>
            </div>
          </div>
          <Divider class="w-full" />
          <div class="grid grid-cols-2">
            <div class="flex flex-col">
              <Skeleton height="1rem" class="mb-2"></Skeleton>
              <Skeleton height="1rem" class="mb-2"></Skeleton>
            </div>
          </div>
        </div>

        <!-- ESTRUCTURA EN MODO EDICIÓN -->
        <div v-else-if="isEditing">
          <Form ref="formRef" :resolver="resolver" @submit="onSubmit" class="grid grid-cols-2 gap-4">
            <!-- CORREO INSTITUCIONAL DEL USUARIO -->
            <FormField v-slot="$field" name="correoInstitucional" :initialValue="props.value?.correo_institucional || ''" class="flex flex-col gap-2">
              <span class="font-semibold">Correo Institucional</span>
              <InputText v-bind="$field" placeholder="Correo de la institución actual" autocomplete="off" />
              <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
            </FormField>

            <!-- INSTITUCIÓN DEL USUARIO -->
            <FormField v-slot="$field" name="institucionUsuario" :initialValue="props.value?.INSTITUCION_ID || ''" class="flex flex-col gap-2">
              <span class="font-semibold">Institución activa actual</span>

              <SelectGeneralidades type="instituciones" :modelValue="$field.value" @update:modelValue="$field.onChange" />

              <Message v-if="$field.error" severity="error" variant="simple">
                {{ $field.error.message }}
              </Message>
            </FormField>

            <!-- PERFIL DEL USUARIO (ROL) -->
            <FormField v-slot="$field" name="perfilUsuario" :initialValue="props.value?.ROL_ID || 'a'" class="flex flex-col gap-2">
              <span class="font-semibold">Seleccionar perfil del usuario</span>

              <SelectGeneralidades type="perfiles" :modelValue="$field.value" @update:modelValue="$field.onChange" />

              <Message v-if="$field.error" severity="error" variant="simple">
                {{ $field.error.message }}
              </Message>
            </FormField>
          </Form>
        </div>

        <!-- ESTRUCTURA EN VISTA PLANA -->
        <div v-else>
          <div class="grid grid-cols-2">
            <div class="flex flex-col">
              <span class="text-lg font-medium">Correo Institucional</span>
              <span class="font-bold">{{ value.correo_institucional }}</span>
            </div>
            <div class="flex flex-col">
              <span class="text-lg font-medium">Institución</span>
              <span class="font-bold">{{ value.Institucion }}</span>
            </div>
          </div>
          <Divider class="w-full" />
          <div class="grid grid-cols-2">
            <div class="flex flex-col">
              <span class="text-lg font-medium">Perfil del usuario</span>
              <span class="font-bold">{{ value.rol }}</span>
            </div>
          </div>
        </div>
      </template>
      <template #footer>
        <div class="flex justify-between">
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
