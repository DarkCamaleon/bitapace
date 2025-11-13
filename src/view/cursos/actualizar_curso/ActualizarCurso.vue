<script setup>
// VARIABLES GLOBALES
import z from 'zod'
import { ref, computed } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { useCursosStore } from '@/stores/cursos'
// COMPONENTES
import Message from 'primevue/message'
import Dialog from 'primevue/dialog'
// COMPONENTES PRIME
import InputText from 'primevue/inputtext'

const useCursos = useCursosStore()
const { actualizarCurso, recargarCursos } = useCursos

const formCursos = ref(null)
const niveles = ref([
    { label: 'TERCERO', value: 'TERCERO' },
    { label: 'CUARTO', value: 'CUARTO' },
])
const emit = defineEmits(['update:modelValue'])
const props = defineProps({
    modelValue: Boolean,
    data: Object,
})
const schema = z.object({
    seccionCurso: z.string().min(2, { message: 'Minimo 2 caracteres' }),
    nivelCurso: z.string().min(1, { message: 'Campo obligatorio' }),
})
const resolver = zodResolver(schema)
const internalVisible = computed({
    get: () => props.modelValue,
    set: (value) => emit('update:modelValue', value),
})

const uploadCursos = async ({ valid, values }) => {
    if (!valid) return
    try {
        const json = {
            curso: props.data.CURSO_ID,
            nivel: values.nivelCurso,
            descripcion: values.seccionCurso,
        }
        await actualizarCurso(json)
    } catch (error) {
        console.log(error)
    } finally {
        internalVisible.value = false
        await recargarCursos(props.data.INSTITUCION_ID)
    }
}
</script>

<template>
    <Dialog v-model:visible="internalVisible" :draggable="false" modal header="Editar Curso" class="w-[30rem]">
        <Form :resolver="resolver" ref="formCursos" @submit="uploadCursos">
            <div class="grid grid-cols-1 gap-2 xl:grid xl:grid-cols-1 mt-2">
                <!-- DESCRIPCIÓN DE LA INSERCCIÓN -->
                <FormField v-slot="$field" name="seccionCurso" class="flex flex-col col-span-2 gap-2 xl:col-span-2"
                    :initialValue="data.DESCRIPCION">
                    <span class="font-semibold">Sección</span>
                    <InputText variant="filled" placeholder="Sección eje: 3A, 4A"></InputText>
                    <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
                </FormField>

                <!-- NIVEL DEL CURSO -->
                <FormField v-slot="$field" name="nivelCurso" class="flex flex-col gap-2 col-span-2 xl:col-span-2"
                    :initialValue="data.NIVEL">
                    <span class="font-semibold">Nivel de Curso</span>
                    <Select :options="niveles" optionLabel="label" optionValue="value"
                        placeholder="Ejemplo: Tercero, Cuarto" variant="filled"></Select>
                    <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }} </Message>
                </FormField>
            </div>
            <div class="flex justify-end mt-4">
                <Button type="submit" class="btn-primary" label="Guardar cambios" icon="pi pi-plus"></Button>
            </div>
        </Form>
    </Dialog>
</template>
