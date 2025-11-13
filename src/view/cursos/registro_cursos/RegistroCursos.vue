<script setup>
// VARIABLES GLOBALES
import { z } from 'zod'
import { ref } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
// COMPOSABLES
import { instance } from '@/composable/axios_instance';

// COMPONENTES
import FormDatosCursos from './sub_formularios/FormDatosCursos.vue';

const isCursos = ref(false)
const componenteCursos = ref()
const showCursosError = ref(false);

// console.log(componenteCursos.value.cursosAgregados);
const addCursos = async () => {
    if (componenteCursos.value.cursosAgregados.length === 0) {
        showCursosError.value = true
        return;
    }
    try {

        const json = {
            ...componenteCursos.value.cursosAgregados
        }
        const response = await instance('Cursos/', { method: 'POST', data: json });
        componenteCursos.value.cursosAgregados.splice(0)
        showCursosError.value = false
        componenteCursos.value.$refs.formCursos?.reset()
    } catch (error) {


    }
}
</script>

<template>
    <Card class="w-full xl:w-[60rem]">
        <template #content>
            <Form @submit="addCursos">
                <FormDatosCursos ref="componenteCursos" :showError="showCursosError"></FormDatosCursos>
                <div class="flex justify-end mt-5">
                    <Button type="submit" class="btn-primary" label="Guardar Cursos" icon="pi pi-plus"></Button>
                </div>
            </Form>
        </template>
    </Card>
</template>