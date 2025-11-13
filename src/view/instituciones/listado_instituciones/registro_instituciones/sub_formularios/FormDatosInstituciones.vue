<script setup>
//Librerias Globales
import { computed } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { z } from 'zod'
//Componentes prime
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import Form from '@primevue/forms/form'
import FormField from '@primevue/forms/formfield'
//Componentes
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'
import { useGeneralidadesStore } from '@/stores/generalidades'
import { useInstitucionesStore } from '@/stores/instituciones'
//Composables

const useInstituciones = useInstitucionesStore()
const { insertarInstitucion } = useInstituciones
const useGeneralidades = useGeneralidadesStore()
const { institucionesGeneralidades } = useGeneralidades

const schema = z.object({
  nombreInstitucion: z.string().nonempty({ message: 'Campo obligatorio' }).min(3, { message: 'Debe contener al menos 3 caracteres' }).max(80, { message: 'Máximo 80 caracteres' }),
  rdbInstitucion: z
    .string()
    .min(3, { message: 'Debe contener al menos 3 caracteres' })
    .max(25, { message: 'Máximo 25 caracteres' })
    .regex(/^[0-9]+$/, { message: 'Solo se permiten números' }),
  direccionInstitucion: z.string().nonempty({ message: 'Campo obligatorio' }).min(5, { message: 'Debe contener al menos 5 caracteres' }).max(100, { message: 'Máximo 100 caracteres' }),

  correoInstitucion: z.string().nonempty({ message: 'Campo obligatorio' }).min(5, { message: 'Debe contener al menos 5 caracteres' }).max(320, { message: 'Máximo 320 caracteres' }).email({ message: 'El email es incorrecto' }),
  telefonoInstitucion: z.string().nonempty({ message: 'Campo obligatorio' }).min(5, { message: 'Debe contener al menos 5 caracteres' }).max(25, { message: 'Máximo 25 caracteres' }),
  ciudadInstitucion: z.string().nonempty({ message: 'Campo obligatorio' }).min(5, { message: 'Debe contener al menos 5 caracteres' }).max(30, { message: 'Máximo 30 caracteres' }),
})
const resolver = zodResolver(schema)

const props = defineProps({
  modelValue: Boolean,
})

const internalVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const emit = defineEmits(['update:modelValue', 'insert-success'])

const onSubmit = async ({ valid, values }) => {
  if (!valid) return
  try {
    const json = {
      nombre: values?.nombreInstitucion,
      rbd: values?.rdbInstitucion,
      direccion: values?.direccionInstitucion,
      correo: values?.correoInstitucion,
      telefono: values?.telefonoInstitucion,
      comuna: values?.ciudadInstitucion,
    }
    insertarInstitucion(json)
    institucionesGeneralidades()
    internalVisible.value = false
  } catch (error) {
    console.log(error)
  }
}
</script>

<template>
  <Dialog v-model:visible="internalVisible" :draggable="false" modal header="Agregar Institución">
    <Form :resolver="resolver" @submit="onSubmit">
      <div class="grid grid-cols-2 gap-4">
        <FormField v-slot="$field" name="nombreInstitucion" initialValue="" class="flex flex-col gap-2 col-span-2">
          <span class="font-semibold">Nombre de la Institución</span>
          <InputText placeholder="Nombre de la Institución" variant="filled" />
          <Message v-if="$field?.invalid" severity="error" variant="simple">{{ $field.error?.message }} </Message>
        </FormField>

        <FormField v-slot="$field" name="rdbInstitucion" initialValue="" class="flex flex-col gap-2">
          <span class="font-semibold">RBD (Rol Base de Datos)</span>
          <InputText placeholder="Código unico del establecimiento" variant="filled" />
          <Message v-if="$field?.invalid" severity="error" variant="simple">{{ $field.error?.message }} </Message>
        </FormField>

        <FormField v-slot="$field" name="telefonoInstitucion" initialValue="" class="flex flex-col gap-2">
          <span class="font-semibold">Telefono de la Institución</span>
          <InputText placeholder="Télefono de la institución" variant="filled" />
          <Message v-if="$field?.invalid" severity="error" variant="simple">{{ $field.error?.message }} </Message>
        </FormField>

        <FormField v-slot="$field" name="direccionInstitucion" initialValue="" class="flex flex-col gap-2 col-span-2">
          <span class="font-semibold">Dirección de la institución</span>
          <InputText placeholder="Ubicación del establecimiento" variant="filled" />
          <Message v-if="$field?.invalid" severity="error" variant="simple">{{ $field.error?.message }} </Message>
        </FormField>

        <FormField v-slot="$field" name="correoInstitucion" initialValue="" class="flex flex-col gap-2">
          <span class="font-semibold">Correo de la Institución</span>
          <InputText placeholder="Ejemplo@institución.cl" variant="filled" />
          <Message v-if="$field?.invalid" severity="error" variant="simple">{{ $field.error?.message }} </Message>
        </FormField>

        <FormField v-slot="$field" name="ciudadInstitucion" initialValue="" class="flex flex-col gap-2">
          <span class="font-semibold">Comuna:</span>
          <SelectGeneralidades type="comunas"></SelectGeneralidades>
          <Message v-if="$field?.invalid" severity="error" variant="simple">{{ $field.error?.message }} </Message>
        </FormField>
      </div>
      <div class="flex justify-end mt-4">
        <div class="flex gap-2">
          <Button type="submit" label="Registrar" class="btn-primary" icon="pi pi-plus" />
        </div>
      </div>
    </Form>
  </Dialog>
</template>
