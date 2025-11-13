<script setup>
// VARIABLES GLOBALES
import { ref, computed, onMounted, watch, nextTick } from 'vue';
import z from 'zod'
import { zodResolver } from '@primevue/forms/resolvers/zod'

// PRIMEVUE 
import Dialog from 'primevue/dialog';
import Message from 'primevue/message'
import Skeleton from 'primevue/skeleton';
import Textarea from 'primevue/textarea';
import InputText from 'primevue/inputtext'
import FloatLabel from 'primevue/floatlabel';
import DatePicker from 'primevue/datepicker';
import TreeSelect from 'primevue/treeselect';


// STORES
import { storeToRefs } from 'pinia';
import { useHabilidadesStore } from '@/stores/habilidades';
import { useActividadesStore } from '@/stores/actividades'


const useHabilidad = useHabilidadesStore();
const { habilidadesActividad } = useHabilidad;
const { habilidades, loader } = storeToRefs(useHabilidad)

const useActividades = useActividadesStore()
const { actualizarActividad, llamarActividadesVigentes } = useActividades
const { actividad } = storeToRefs(useActividades)

const form = ref(null)

const emit = defineEmits(['update:modelValue'])
const props = defineProps({ modelValue: Boolean, data: Object })
const internalVisible = computed({ get: () => props.modelValue, set: (value) => emit('update:modelValue', value), })

const horaInicial = ref(null)
const horaTermino = ref(null)
const today = new Date();

const habSelected = ref(null);
const selected = ref(null)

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
        if (!val) return null;

        if (typeof val === 'string' && val.includes('/')) {
            const [day, month, year] = val.split('/');
            return new Date(`${year}-${month}-${day}T00:00:00`);
        }
        if (val instanceof Date) return val;

        return null;
    }, z.union([
        z.date({ required_error: 'La fecha es obligatoria.' }),
        z.null().refine((v) => v !== null, { message: 'La fecha es obligatoria.' })
    ])),

    horaInicial: z.preprocess((val) => {
        if (!val) return null;

        if (typeof val === 'string' && /^\d{2}:\d{2}$/.test(val)) {
            return new Date(`1970-01-01T${val}:00`);
        }

        if (val instanceof Date) return val;

        return null;
    }, z.union([
        z.date({ required_error: 'La hora de inicio es obligatoria.' }),
        z.null().refine((v) => v !== null, { message: 'La hora de inicio es obligatoria.' })
    ])),

    horaTermino: z.preprocess((val) => {
        if (!val) return null;

        if (typeof val === 'string' && /^\d{2}:\d{2}$/.test(val)) {
            return new Date(`1970-01-01T${val}:00`);
        }

        if (val instanceof Date) return val;

        return null;
    }, z.union([
        z.date({ required_error: 'La hora de inicio es obligatoria.' }),
        z.null().refine((v) => v !== null, { message: 'La hora de inicio es obligatoria.' })
    ])),
    descripcionActividad: z
        .string({ message: 'La descripción es obligatoria.' })
        .min(20, { message: 'La descripción debe tener al menos 20 caracteres.' })
        .max(4000, { message: 'La descripción no debe superar los 4000 caracteres.' })

});

const resolver = zodResolver(schema);
const formatDateSlash = (date) => {
    if (!date) return ''
    const d = new Date(date)

    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()

    return `${day}/${month}/${year}`
}
const updateActividad = async ({ valid }) => {
    if (!valid) return;
    try {
        const json = {
            actividad: props.data.ACTIVIDAD_ID,
            nombre: form.value.states.nombreActividad.value,
            descripcion: form.value.states.descripcionActividad.value,
            fecha_inicio: formatDateSlash(form.value.states.fechaInicio.value),
            hora_inicio: form.value.states.horaInicial.value,
            hora_termino: form.value.states.horaTermino.value,
            habilidad: habSelected.value
        }
        await actualizarActividad(json)
        setTimeout(async () => {
            await llamarActividadesVigentes();
        }, 500)
        internalVisible.value = false;
    } catch (error) {
        console.log(error);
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

watch(() => props.modelValue, async (newValue) => {
    if (newValue) {
        await cargarHabilidades()
    }
})

watch(selected, (newValue) => {
});

</script>

<template>

    <Dialog v-model:visible="internalVisible" modal header="Actualizar actividad" :style="{ width: '40rem' }">
        <Form v-if="actividad" ref="form" :resolver="resolver" @submit="updateActividad"
            :initialValues="{ fechaInicio: data.HORARIO_INICIO.split(' ')[0], horaInicial: data.HORARIO_INICIO.split(' ')[1], horaTermino: data.HORARIO_TERMINO.split(' ')[1], descripcionActividad: actividad.DESCRIPCION }">
            <div class=" grid grid-cols-1 xl:grid xl:grid-cols-2 gap-4">

                <!-- TITULO -->
                <FormField v-slot="$field" name="nombreActividad" class="flex flex-col col-span-2 gap-2 xl:col-span-2"
                    :initialValue="data.NOMBRE_ACTIVIDAD">
                    <span class="font-semibold">Título</span>
                    <InputText variant="filled"
                        placeholder="Ingrese un título al evento, ejemplo: Actividad 1, Actividad 2">
                    </InputText>
                    <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message }}
                    </Message>
                </FormField>

                <div class="flex flex-col col-span-2 gap-2 xl:col-span-2">
                    <span class="font-semibold">Habilidad</span>
                    <Message severity="info">Habilidad de esta actividad: <b>{{ props.data.HABILIDAD }}</b></Message>
                    <TreeSelect v-model="selected" name="habilidadActividad" selectionMode="single" showClear
                        variant="filled" :options="habilidades" placeholder="Ejemplo: Difusión / Lanzamiento PACE"
                        @update:modelValue="onValueChange">
                    </TreeSelect>
                </div>

                <!-- FECHA DE INICIO -->
                <div class="flex flex-col col-span-2 gap-2 xl:col-span-1">
                    <span class="font-semibold">Fecha de Inicio</span>
                    <DatePicker variant="filled" name="fechaInicio" showIcon fluid :minDate="today"
                        dateFormat="dd/mm/yy" placeholder="Fecha y hora de inicio" />
                    <!-- <pre class="text-xs bg-gray-100 p-2 rounded">{{ form.states.fechaInicio }}</pre> -->
                    <Message v-if="form?.states?.fechaInicio?.error?.message" severity="error" variant="simple">
                        {{ form.states.fechaInicio.error.message }}
                    </Message>
                </div>

                <div></div>

                <!-- Hora DE INICIO -->
                <div class="flex flex-col col-span-2 gap-2 xl:col-span-1">
                    <span class="font-semibold">Hora de Inicio</span>
                    <DatePicker v-model="horaInicial" variant="filled" name="horaInicial" showIcon fluid
                        iconDisplay="input" timeOnly placeholder="Desde qué hora comienza">
                        <template #inputicon="slotProps">
                            <i class="pi pi-clock" @click="slotProps.clickCallback" />
                        </template>
                    </DatePicker>
                    <!-- <pre class="text-xs bg-gray-100 p-2 rounded">{{ form.states.horaInicial }}</pre> -->

                    <Message v-if="form?.states?.horaInicial?.error?.message" severity="error" variant="simple">
                        {{ form.states.horaInicial.error.message }}
                    </Message>
                </div>

                <!-- Hora DE TERMINO -->
                <div class="flex flex-col col-span-2 gap-2 xl:col-span-1">
                    <span class="font-semibold">Hora de Término</span>
                    <DatePicker v-model="horaTermino" variant="filled" name="horaTermino" showIcon fluid
                        iconDisplay="input" timeOnly placeholder="Hasta qué hora dura">
                        <template #inputicon="slotProps">
                            <i class="pi pi-clock" @click="slotProps.clickCallback" />
                        </template>
                    </DatePicker>

                    <Message v-if="form?.states?.horaTermino?.error?.message" severity="error" variant="simple">
                        {{ form.states.horaTermino.error.message }}
                    </Message>
                </div>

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
            </div>

            <div class="flex justify-end mt-4">
                <Button type="submit" label="Actualizar cambios" class="btn-primary"></Button>
            </div>
        </Form>
    </Dialog>

</template>
