<script setup>
// VARIABLES GLOBALES
import z from 'zod';
import { ref, computed } from 'vue';
import { zodResolver } from '@primevue/forms/resolvers/zod'

// PRIMEVUE
import Dialog from 'primevue/dialog';
import Message from 'primevue/message'
import InputText from 'primevue/inputtext'

// COMPONENTES
import { useContactosStore } from '@/stores/contactos';
import { usePersonalStore } from '@/stores/personal';
import SelectGeneralidades from '@/components/SelectGeneralidades.vue';

const useContacto = useContactosStore();
const usePersonal = usePersonalStore();
const { refrescarUsuario } = usePersonal;
const { actualizarContacto } = useContacto;

const contactoSeleccionado = ref(null);
const props = defineProps({ modelValue: Boolean, contacto: Object, usuario: String });
const emit = defineEmits(["update:modelValue"]);
const internalVisible = computed({ get: () => props.modelValue, set: (value) => emit("update:modelValue", value) });

const schema = z.discriminatedUnion('tipoContacto', [
    // VALIDADOR DEL CORREO Institucional
    z.object({
        tipoContacto: z.union([z.literal(1), z.literal('1')]),
        valorContacto: z.string()
            .min(5, { message: "El correo es demasiado corto" })
            .max(254, { message: "El correo excede la longitud máxima permitida" })
            .email({ message: 'Debe ser un correo valido.' }),
    }),
    // VALIDADOR DEL CORREO PERSONAL
    z.object({
        tipoContacto: z.union([z.literal(2), z.literal('2')]),
        valorContacto: z.string()
            .min(5, { message: "El correo es demasiado corto" })
            .max(254, { message: "El correo excede la longitud máxima permitida" })
            .email({ message: 'Debe ser un correo valido.' }),
    }),
    // VALIDADOR DEL TELEFONO
    z.object({
        tipoContacto: z.union([z.literal(3), z.literal('3')]),
        valorContacto: z
            .string()
            .regex(/^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/, { message: 'Debe ser un número de teléfono válido.' })
            .max(12, { message: 'El número de teléfono es muy largo' }),
    }),
    // VALIDADOR DEL WASAP
    z.object({
        tipoContacto: z.union([z.literal(4), z.literal('4')]),
        valorContacto: z
            .string()
            .min(1, { message: "Contacto de telefono debe de tener 12 caracteres" })
            .max(12, { message: 'Contacto de telefono debe de maximo 12 caracteres' })
            .regex(/^\+569\d{8}$/, { message: 'Formato de whatsapp mal armado' }),
    }),
    // VALIDADOR DEL INSTA
    z.object({
        tipoContacto: z.union([z.literal(5), z.literal('5')]),
        valorContacto: z
            .string()
            .min(1, { message: "El usuario no puede estar vacío" })
            .max(30, { message: "El usuario no puede tener más de 30 caracteres" })
            .regex(/^[a-zA-Z0-9._]+$/, { message: "Solo se permiten letras, números, puntos y guiones bajos" })
    })
])

const resolver = zodResolver(schema)

console.log(props.contacto);

const updateContacto = async ({ valid, values }) => {
    if (!valid) return;
    try {
        const json = [{
            usuario: parseInt(props.usuario),
            idcontacto: props.contacto.CONTACTO_ID,
            tipo_contacto: values.tipoContacto,
            contacto: values.valorContacto
        }]
        await actualizarContacto(json)
        await refrescarUsuario(props.usuario);
        internalVisible.value = false;
    } catch (error) {
        console.log(error)
    }
}
</script>


<template>

    <Dialog v-model:visible="internalVisible" :draggable="false" modal header="Editar contacto" class="w-[30rem]">
        <div class="flex flex-col">
            <Form :resolver="resolver" @submit="updateContacto">
                <div class="flex flex-col gap-4">
                    <FormField v-slot="$field" name="tipoContacto" :initialValue="contacto.TIPO_ID">
                        <SelectGeneralidades v-model="contactoSeleccionado" type="contactos">
                        </SelectGeneralidades>
                        <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message
                            }} </Message>
                    </FormField>

                    <FormField v-slot="$field" name="valorContacto" :initialValue="contacto.VALOR">
                        <InputText variant="filled" placeholder="Valor nuevo contacto" class="w-full" />
                        <Message v-if="$field.error" severity="error" variant="simple">{{ $field.error.message
                            }} </Message>
                    </FormField>
                </div>
                <div class="flex justify-end mt-4">
                    <Button type="submit" class="btn-primary" label="Guardar cambios"></Button>
                </div>
            </Form>
        </div>
    </Dialog>

</template>