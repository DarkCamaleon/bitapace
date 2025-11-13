<script setup>
// VARIABLES GLOBALES
import { ref, onMounted } from 'vue'
import { useUsuariosStore } from '@/stores/funciones'
import { storeToRefs } from 'pinia'
// COMPONENTES PRIME
import Select from 'primevue/select'
import Avatar from 'primevue/avatar'
// COMPONENTES
// COMPOSABLES
import { getInitials } from '@/composable/use_initials'

// VARIABLES
const userSelected = defineModel()

const useUsuarios = useUsuariosStore()
const { lista } = storeToRefs(useUsuarios);
const { cargarUsuarios } = useUsuarios

onMounted(() => {
  cargarUsuarios();
});

</script>

<template>
  <Select variant="filled" v-if="lista" v-model="userSelected" :options="lista" filter optionLabel="NOMBRES"
    placeholder="Seleccione un usuario" class="w-full max-w-full">
    <template #value="slotProps">
      <div v-if="slotProps.value" class="flex items-center">
        <div>{{ slotProps.value.NOMBRES }} {{ slotProps.value.APELLIDOS }}</div>
      </div>

      <span v-else>{{ slotProps.placeholder }}</span>
    </template>

    <template #option="slotProps">
      <div class="flex items-center gap-2">
        <Avatar :label="getInitials(slotProps.option)" class="mr-2" style="background-color: #ece9fc; color: #2a1261"
          shape="circle" />

        <div class="font-semibold">{{ slotProps.option.NOMBRES }} {{ slotProps.option.APELLIDOS }}</div>
      </div>
    </template>
  </Select>
</template>
