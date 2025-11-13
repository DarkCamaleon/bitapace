<script setup>
// VARIABLES GLOBALES
import { ref } from 'vue';
// COMPONENTES PRIME
import SelectButton from 'primevue/selectbutton';
// COMPONENTES
import FormManual from './registro_manual/FormManual.vue';
import FormMasivo from './registro_masivo/FormMasivo.vue';

const options = ref([
    { label: 'Registro manual de usuarios', value: 'manual', icon: 'pi pi-user' },
    { label: 'Registro masivo de usuarios', value: 'masivo', icon: 'pi pi-users' },
]);
const first = ref('manual')
</script>


<template>

    <Card>
        <template #title>
            <SelectButton v-model="first" :options="options" :allowEmpty="false" optionLabel="label" optionValue="value"
                dataKey="value" aria-labelledby="custom">
                <template #option="slotProps">
                    <div class="flex gap-2">
                        <i :class="slotProps.option.icon"></i>
                        <span>{{ slotProps.option.label }}</span>
                    </div>
                </template>
            </SelectButton>

        </template>
        <template #content>
            <FormManual v-if="first === 'manual'"></FormManual>
            <FormMasivo v-else-if="first === 'masivo'"></FormMasivo>
        </template>
    </Card>

</template>