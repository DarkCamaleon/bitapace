<script setup>
import { ref } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import ColumnGroup from 'primevue/columngroup'
import Row from 'primevue/row'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'

const rowSearched = ref(null)

const props = defineProps({
  data: {
    require: true,
  },
})

console.log(props.data)
</script>

<template>
  <DataTable :value="props.data">
    <Column></Column>
  </DataTable>
</template>
