<script setup>
// VARIABLES GLOBALES
import { ref, computed, watch, onMounted } from 'vue';
import z from 'zod'
import { zodResolver } from '@primevue/forms/resolvers/zod'

// PRIMEVUE 
import Dialog from 'primevue/dialog';
import Message from 'primevue/message'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea';
import FloatLabel from 'primevue/floatlabel';
import DatePicker from 'primevue/datepicker';
import TreeSelect from 'primevue/treeselect';

// STORES
import { useCursosStore } from '@/stores/cursos';
import { useActividadesStore } from '@/stores/actividades';
import { useHabilidadesStore } from '@/stores/habilidades';

// COMPONENTES 
import SelectGeneralidades from '@/components/SelectGeneralidades.vue';
import { storeToRefs } from 'pinia';

const useActividades = useActividadesStore();
const { crearActividad, llamarActividadesVigentes } = useActividades;

const useCursos = useCursosStore();
const { recargarCursos } = useCursos
const { lista } = storeToRefs(useCursos)

const useHabilidad = useHabilidadesStore();
const { habilidadesActividad } = useHabilidad;
const { habilidades } = storeToRefs(useHabilidad)

const emit = defineEmits(['update:modelValue'])
const props = defineProps({ modelValue: Boolean, })

const institucionSelected = ref(null);
const cursoSelected = ref(null);
const today = new Date();
const habSelected = ref(null);
const selected = ref(null)
const horaInicial = ref(null)
const horaTermino = ref(null)
const form = ref(null)

const internalVisible = computed({ get: () => props.modelValue, set: (value) => emit('update:modelValue', value), })

watch(() => institucionSelected.value, async (newValue) => {
    console.log(newValue);
    await recargarCursos(newValue);
    console.log(form.value.reset)
})

const formatDateSlash = (date) => {
    if (!date) return ''
    const d = new Date(date)

    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()

    return `${day}/${month}/${year}`
}

const formatHour = (date) => {
    if (!date) return ''
    const d = new Date(date)

    d.setSeconds(0, 0)

    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')

    return `${hours}:${minutes}`
}

const schema = z.object({
    cursoInstitucion: z
        .string({ message: 'Campo obligatorio' }),
    nombreActividad: z
        .string()
        .min(1, { message: 'Campo obligatorio' })
        .max(100, { message: 'No debe contener más de 100 caracteres' }),
    habilidadActividad: z
        .any()
        .refine(
            (val) => val && Object.keys(val).length > 0,
            { message: 'Habilidad obligatoria.' }
        ),
    fechaInicio: z.preprocess((val) => {
        if (val === '' || val === null) {
            return null;
        }

        return new Date(val);
    }, z.union([z.date(), z.null().refine((val) => val !== null, { message: 'La fecha es obligatorio.' })])),
    horaInicial: z.preprocess((val) => {
        if (val === '' || val === null) return null;
        return new Date(val);
    },
        z.union([
            z.date({ required_error: 'La hora de inicio es obligatoria.' }),
            z.null().refine((val) => val !== null, { message: 'La hora de inicio es obligatoria.' })
        ])
    ),
    horaTermino: z.preprocess((val) => {
        if (val === '' || val === null) {
            return null;
        }
        return new Date(val);
    }, z.union([z.date(), z.null().refine((val) => val !== null, { message: 'La hora inicial es obligatoria.' })])),

    descripcionActividad: z
        .string({ message: 'La descripción es obligatoria.' })
        // .min(20, { message: 'La descripción debe tener al menos 20 caracteres.' })
        .max(150, { message: 'La descripción no debe superar los 150 caracteres.' })



});

const resolver = zodResolver(schema);

const resetModal = () => {
    form.value?.reset();
    cursoSelected.value = null;
    habSelected.value = null;
    selected.value = null;
    horaInicial.value = null;
    horaTermino.value = null;
};


const addActividad = async ({ valid, values }) => {
    if (!valid) return;
    try {
        const json = {
            curso: values.cursoInstitucion,
            nombre: values.nombreActividad,
            descripcion: values.descripcionActividad,
            fecha_inicio: formatDateSlash(values.fechaInicio),
            hora_inicio: formatHour(values.horaInicial),
            hora_termino: formatHour(values.horaTermino),
            habilidad: habSelected.value
        }
        await crearActividad(json);

        setTimeout(async () => {
            await llamarActividadesVigentes();
        }, 500)


    } catch (error) {
        console.log(error);
        internalVisible.value = false
    } finally {
        resetModal();
        institucionSelected.value = null;
        internalVisible.value = false
    }
}

const marcarNoSeleccionables = (nodes) => {
    if (!Array.isArray(nodes)) return
    for (const node of nodes) {
        if (Array.isArray(node.children) && node.children.length > 0) {
            node.selectable = false
            marcarNoSeleccionables(node.children)
        }
    }
}

const cargarHabilidades = async () => {
    try {
        await habilidadesActividad()
        marcarNoSeleccionables(habilidades.value)
    } catch (error) {
        console.error('Error cargando habilidades:', error)
    }
}
const findNodeByKey = (nodes, key) => {
    for (const node of nodes) {
        if (node.key === key) return node
        if (node.children?.length) {
            const found = findNodeByKey(node.children, key)
            if (found) return found
        }
    }
    return null
}

const onValueChange = (val) => {
    if (!val || typeof val !== 'object' || Object.keys(val).length === 0) {
        habSelected.value = null
        return
    }

    const key = Object.keys(val)[0]
    const node = findNodeByKey(habilidades.value, key)
    habSelected.value = node?.data ?? null
}

onMounted(cargarHabilidades)


</script>



<template>
    <Dialog v-model:visible="internalVisible" modal header="Crear Actividad" :style="{ width: '40rem' }"
        :initialValues="{ horarioInicial: '', horarioTermino: '', habilidadActividad: null, descripcionActividad: null }">
        <Form ref="form" v-slot="{ reset }" :resolver="resolver" @submit="addActividad">
            <div class="grid grid-cols-1 xl:grid xl:grid-cols-2 gap-4">
                <!-- INSTITUCION DEL EVENTO -->
                <FormField v-slot="$field" name="institucionUsuario" class="flex flex-col col-span-2 gap-2"
                    initialValue="">
                    <span class="font-semibold">Seleccionar institución</span>
                    <SelectGeneralidades v-model="institucionSelected" type="instituciones">
                    </SelectGeneralidades>
                    <Message v-if="$field.error" severity="error" variant="simple">{{
                        $field.error.message }} </Message>
                </FormField>

                <template v-if="institucionSelected">
                    <!-- CURSOS ASOCIADOS A LA INSTITUCIÓN -->
                    <FormField v-slot="$field" name="cursoInstitucion" class="flex flex-col col-span-2 gap-2">
                        <span class="font-bold">Cursos</span>
                        <Select v-model="cursoSelected" :options="lista" variant="filled" optionLabel="DESCRIPCION"
                            optionValue="CURSO_ID" placeholder="Seleccione el curso"
                            :disabled="!institucionSelected"></Select>
                        <Message v-if="$field.error" severity="error" variant="simple">{{
                            $field.error.message }} </Message>
                    </FormField>

                    <!-- TITULO -->
                    <FormField v-slot="$field" name="nombreActividad"
                        class="flex flex-col col-span-2 gap-2 xl:col-span-2" initialValue="">
                        <span class="font-semibold">Título</span>
                        <InputText variant="filled"
                            placeholder="Ingrese un título al evento, ejemplo: Actividad 1, Actividad 2">
                        </InputText>
                        <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }}
                        </Message>
                    </FormField>

                    <!-- HABILIDAD A ENTRENAR -->
                    <div class="flex flex-col col-span-2 gap-2 xl:col-span-2">
                        <span class="font-semibold">Habilidad</span>
                        <TreeSelect v-model="selected" selectionMode="single" showClear variant="filled"
                            :options="habilidades" optionValue="data" name="habilidadActividad"
                            placeholder="Ejemplo: Difusion / Lanzamiento PACE " fluid
                            @update:modelValue="onValueChange" />
                        <Message v-if="form?.states?.habilidadActividad?.error?.message" severity="error"
                            variant="simple">
                            {{ form.states.habilidadActividad.error.message }}
                        </Message>
                    </div>


                    <!-- FECHA DE INICIO -->
                    <div class="flex flex-col col-span-2 gap-2 xl:col-span-1">
                        <span class="font-semibold">Fecha de actividad</span>
                        <DatePicker variant="filled" name="fechaInicio" showIcon fluid :minDate="today"
                            dateFormat="dd/mm/yy" placeholder="Fecha y hora de inicio" />
                        <Message v-if="form?.states?.fechaInicio?.error?.message" severity="error" variant="simple">
                            {{ form.states.fechaInicio.error.message }}
                        </Message>
                    </div>

                    <div></div>

                    <!-- Hora DE INICIO -->
                    <div class="flex flex-col col-span-2 gap-2 xl:col-span-1">
                        <span class="font-semibold">Hora de inicio</span>
                        <DatePicker v-model="horaInicial" variant="filled" name="horaInicial" showIcon fluid
                            iconDisplay="input" timeOnly placeholder="Desde qué hora comienza">
                            <template #inputicon="slotProps">
                                <i class="pi pi-clock" @click="slotProps.clickCallback" />
                            </template>
                        </DatePicker>
                        <Message v-if="form?.states?.horaInicial?.error?.message" severity="error" variant="simple">
                            {{ form.states.horaInicial.error.message }}
                        </Message>
                    </div>

                    <!-- Hora DE TERMINO -->
                    <div class="flex flex-col col-span-2 gap-2 xl:col-span-1">
                        <span class="font-semibold">Hora de término</span>
                        <DatePicker v-model="horaTermino" variant="filled" name="horaTermino" showIcon fluid
                            iconDisplay="input" timeOnly placeholder="Hasta qué hora dura">
                            <template #inputicon="slotProps">
                                <i class="pi pi-clock" @click="slotProps.clickCallback" />
                            </template>
                        </DatePicker>
                        <!-- <pre class="text-xs bg-gray-100 p-2 rounded">{{ form.states.horaInicial }}</pre> -->

                        <Message v-if="form?.states?.horaTermino?.error?.message" severity="error" variant="simple">
                            {{ form.states.horaTermino.error.message }}
                        </Message>
                    </div>

                    <!-- FECHA DE TERMINO -->
                    <!-- <div class="flex flex-col col-span-2 gap-2 xl:col-span-1" initialValue="">
                        <span class="font-semibold">Fecha de Termino</span>
                        <DatePicker variant="filled" name="horarioTermino" showIcon fluid showTime hourFormat="24"
                            dateFormat="dd/mm/yy" placeholder="Fecha y hora de termino" />

                        <Message v-if="form?.states?.horarioTermino?.error?.message" severity="error" variant="simple">
                            {{ form.states.horarioTermino.error.message }}
                        </Message>
                    </div> -->

                    <!-- DESCRIPCIÓN -->
                    <div class="flex flex-col col-span-2 gap-2 xl:col-span-2">
                        <FloatLabel variant="on">
                            <Textarea name="descripcionActividad" id="on_label" rows="5" cols="30" style="resize: none"
                                class="w-full" />
                            <label for="on_label">Descripción</label>
                        </FloatLabel>
                        <Message v-if="form?.states?.descripcionActividad?.error?.message" severity="error"
                            variant="simple">
                            {{ form.states.descripcionActividad.error.message }}
                        </Message>
                    </div>
                </template>
            </div>
            <div class="flex justify-end mt-4">
                <Button type="submit" label="Guardar Actividad" class="btn-primary"></Button>
            </div>
        </Form>
    </Dialog>
</template>