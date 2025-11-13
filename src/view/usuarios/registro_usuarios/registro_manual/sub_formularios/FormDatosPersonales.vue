<script setup>
// VARIABLES
import { ref, watch, inject, onMounted } from 'vue'
// COMPONENTES PRIME
import Message from 'primevue/message'
import InputText from 'primevue/inputtext'
import DatePicker from 'primevue/datepicker'
import ToggleSwitch from 'primevue/toggleswitch'
// COMPONENTES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue'

const checked = ref(false)
const today = new Date()
const maxDate = new Date(today.getFullYear() - 15, today.getMonth(), today.getDate())
const formUser = inject('formUser')
// const minDate =

const formValues = ref({
  dniUsuario: '',
  nombresUsuario: '',
  primerApellido: '',
  segundoApellido: '',
  fechaNacimiento: '',
  direccionUsuario: '',
  sexoUsuario: '',
  generoUsuario: '',
  nacionalidadUsuario: '',
})

defineExpose({
  getValues: () => formValues.value,
  checked,
})
watch(checked, (newValue) => {
  if (newValue) formUser.value?.setFieldValue('rutUsuario', '')
  else formUser.value?.setFieldValue('ipeUsuario', '')

  formUser.value?.setFieldValue('checked', newValue)
})
onMounted(() => {
  formUser.value?.setFieldValue('checked', checked.value)
})
</script>

<template>
  <Card class="bg-[#FAFAFA]">
    <template #title>
      <span class="font-semibold">Datos Personales</span>
      <hr class="text-gray-200" />
    </template>
    <template #content>
      <Message severity="info" class="my-5">
        <div class="">
          <p class="me-2">El usuario no cuenta con RUT. En este caso, activar el ingreso de <b>IPE</b>.</p>
          <ToggleSwitch
            v-model="checked"
            :pt="{
              slider: { class: !checked ? 'bg-blue-200' : 'bg-blue-400' },
            }"
          />
        </div>
      </Message>

      <div class="grid grid-col-1 gap-2 xl:grid-cols-2">
        <!-- DNI  DEL USUARIO -->
        <FormField v-slot="$field" name="dniUsuario" class="flex flex-col gap-2" initialValue="">
          <span class="font-semibold">{{ !checked ? 'RUT' : 'IPE' }}</span>
          <InputText variant="filled" v-model="$field.value" placeholder="Ejemplo: 12345678-9" autocomplete="off" @input="formValues.dniUsuario = $field.value" />
          <Message v-if="$field.error" severity="error" variant="simple">
            {{ $field.error.message }}
          </Message>
        </FormField>

        <!-- NOMBRE COMPLETO DEL USUARIO -->
        <FormField v-slot="$field" name="nombresUsuario" class="flex flex-col gap-2" initialValue="">
          <span class="font-semibold">Nombre completo</span>
          <InputText variant="filled" v-model="$field.value" placeholder="Ejemplo: Juanito Pérez" autocomplete="off" @input="formValues.nombresUsuario = $field.value" />
          <Message v-if="$field.error" severity="error" variant="simple">
            {{ $field.error.message }}
          </Message>
        </FormField>

        <!-- PRIMER APELLIDO DEL USUARIO -->
        <FormField v-slot="$field" name="primerApellido" class="flex flex-col gap-2" initialValue="">
          <span class="font-semibold">Primer apellido</span>
          <InputText variant="filled" v-model="$field.value" placeholder="Ejemplo: Rojas, Araya" autocomplete="off" @input="formValues.primerApellido = $field.value" />
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- SEGUNDO APELLIDO DEL USUARIO -->
        <FormField v-slot="$field" name="segundoApellido" class="flex flex-col gap-2" initialValue="">
          <span class="font-semibold">Segundo apellido</span>
          <InputText variant="filled" v-model="$field.value" placeholder="Ejemplo: González" autocomplete="off" @input="formValues.segundoApellido = $field.value" />
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- FECHA DE NACIMIENTO -->
        <FormField v-slot="$field" name="fechaNacimiento" class="flex flex-col gap-2" initialValue="">
          <span class="font-semibold">Fecha nacimiento</span>
          <DatePicker inputClass="w-full" variant="filled" v-model="$field.value" :maxDate="maxDate" dateFormat="dd/mm/yy" placeholder="Ejemplo: 20/12/2005" @update:modelValue="formValues.fechaNacimiento = $field.value" />
          <Message v-if="$field.error" severity="error" variant="simple">
            {{ $field.error.message }}
          </Message>
        </FormField>

        <!-- DIRECCIÓN DEL USUARIO -->
        <FormField v-slot="$field" name="direccionUsuario" class="flex flex-col gap-2" initialValue="">
          <span class="font-semibold">Dirección</span>
          <InputText variant="filled" v-model="$field.value" placeholder="Ejemplo: Av Los condores calle 2435" autocomplete="off" @input="formValues.direccionUsuario = $field.value" />
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- SEXO DEL USUARIO -->
        <FormField v-slot="$field" name="sexoUsuario" class="flex flex-col gap-2" initialValue="">
          <span class="font-semibold">Sexo</span>
          <SelectGeneralidades v-model="$field.value" @update:modelValue="formValues.sexoUsuario = $field.value" type="sexos"></SelectGeneralidades>
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- GÉNERO DEL USUARIO -->
        <FormField v-slot="$field" name="generoUsuario" class="flex flex-col gap-2" initialValue="">
          <span class="font-semibold">Género</span>
          <SelectGeneralidades v-model="$field.value" @update:modelValue="formValues.generoUsuario = $field.value" type="generos"> </SelectGeneralidades>
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>

        <!-- NACIONALIDAD DEL USUARIO -->
        <FormField v-slot="$field" name="nacionalidadUsuario" class="flex flex-col gap-2" initialValue="">
          <span for="nacionalidadUsuario" class="font-semibold">País de origen</span>
          <SelectGeneralidades v-model="$field.value" @update:modelValue="formValues.nacionalidadUsuario = $field.value" type="nacionalidad"> </SelectGeneralidades>
          <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
        </FormField>
      </div>
    </template>
  </Card>
</template>
