<script setup>
// VARIABLES GLOBALES
import { z } from 'zod'
import { ref, provide } from 'vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { useUsuariosStore } from '@/stores/funciones';
// COMPONENTES
import FormDatosContactos from './sub_formularios/FormDatosContactos.vue';
import FormDatosPersonales from './sub_formularios/FormDatosPersonales.vue';
import FormDatosInstitucionales from './sub_formularios/FormDatosInstitucionales.vue';
// COMPOSABLES
import { instance } from '@/composable/axios_instance';

// VARIABLE
const formUser = ref();
const componentContactos = ref();
const componentPersonales = ref();
const componentInstitucionales = ref();
const showContactError = ref(false);

const useUsuarios = useUsuariosStore();
const { insertarUsuario } = useUsuarios;

const schema = z.object({
    checked: z.boolean(),
    dniUsuario: z
        .string()
        .regex(/^\d{1,2}\d{3}\d{3}-[\dkK]$/, { message: 'Formato de inválido.' }),
    nombresUsuario: z
        .string()
        .nonempty({ message: 'Nombres de usuario obligatorios.' })
        .min(3, { message: 'Debe contener al menos 5 caracteres' })
        .max(50, ({ message: 'No debe contener más de 50 caracteres' }))
        .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, { message: 'Solo letras y espacios permitidos.' }),
    primerApellido: z
        .string()
        .min(1, { message: 'Primer apellido obligatorio.' })
        .max(50, ({ message: 'No debe contener más de 50 caracteres' })),
    segundoApellido: z
        .string()
        .min(1, { message: 'Segundo apellido obligatorio.' })
        .max(50, ({ message: 'No debe contener más de 50 caracteres' })),
    direccionUsuario: z
        .string()
        .min(3, { message: 'Debe contener al menos 3 caracteres' })
        .max(50, { message: 'No debe contener más de 50 caracteres' }),
    sexoUsuario: z
        .enum(["MASCULINO", "FEMENINO", "NO ESPECÍFICO"], { message: 'Seleccione una opción valida' }),
    generoUsuario: z
        .enum(["HOMBRE", "MUJER", "PERSONA TRANS", "PERSONA NO BINARIA", "OTRO", "PREFIERO NO RESPONDER"], { message: 'Campo obligatorio' }),
    fechaNacimiento: z
        .date({ message: 'Campo requerido' })
        .nullable(),
    nacionalidadUsuario: z
        .string({ message: 'Debe ser una nacionalidad valida' })
        .regex(/^[A-Z$]/, { message: 'Formato incorrecto' }),
    perfilUsuario: z
        .string()
        .min(1, { message: 'Campo requerido' }),
    fechaInicio: z
        .date({ message: 'Campo requerido' })
        .nullable(),
    fechaFin: z
        .date({ message: 'Campo inválido' })
        .optional()
        .nullable(),
    institucionUsuario: z
        .string()
        .min(1, { message: 'Campo requerido' }),
    cursoInstitucion: z
        .string()
        .min(1, { message: 'Campo requerido' }),

}).superRefine((val, ctx) => {
    if (!val.checked) {
        if (!val.rutUsuario) {
            ctx.addIssue({
                code: 'custom',
                message: 'RUT invalido',
                path: ['rutUsuario'],
            })
        }
    }
    if (val.checked) {
        if (!val.ipeUsuario) {
            ctx.addIssue({
                code: 'custom',
                message: 'IPE invalido',
                path: ['rutUsuario'],
            })
        }
    }
});

const formatDateSlash = (date) => {
    if (!date) return ''
    const d = new Date(date)
    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()
    return `${day}/${month}/${year}`
}

const resolver = zodResolver(schema);


const addUser = async ({ valid }) => {

    if (!valid) return;
    if (componentContactos.value.contactosAgregados.length === 0) {
        showContactError.value = true
        return;
    }

    showContactError.value = false


    try {

        const esIpe = componentPersonales.value.checked;
        const json = {
            rut: esIpe ? '' : componentPersonales.value.getValues()?.dniUsuario,
            ipe: esIpe ? componentPersonales.value.getValues()?.dniUsuario : '',
            nombres: componentPersonales.value.getValues()?.nombresUsuario,
            primer_apellido: componentPersonales.value.getValues()?.primerApellido,
            segundo_apellido: componentPersonales.value.getValues()?.segundoApellido,
            direccion: componentPersonales.value.getValues()?.direccionUsuario,
            sexo: componentPersonales.value.getValues()?.sexoUsuario,
            genero: componentPersonales.value.getValues()?.generoUsuario,
            nacionalidad: componentPersonales.value.getValues()?.nacionalidadUsuario,
            fecha_nacimiento: formatDateSlash(componentPersonales.value.getValues()?.fechaNacimiento),
            rol: componentInstitucionales.value.getValues()?.perfilUsuario,
            fecha_inicio: formatDateSlash(componentInstitucionales.value.getValues()?.fechaInicio),
            fecha_fin: formatDateSlash(componentInstitucionales.value.getValues()?.fechaFin),
            institucion: componentInstitucionales.value.getValues()?.institucionUsuario,
            curso: componentInstitucionales.value.getValues()?.cursoInstitucion,
            contactos: [...componentContactos.value.contactosAgregados]
        }
        await useUsuarios.insertarUsuario(json);
        // const response = await instance('Usuario/', { method: 'POST', data: json });
        console.log("Se hizo la consulta")

        formUser.value.reset();
        componentContactos.value.resetContactos();

    } catch (error) {
        console.log(error);
    }
}

provide('formUser', formUser)

</script>




<template>

    <Form ref="formUser" :resolver="resolver" @submit="addUser" :initialValues="{ checked: false }">

        <div class="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <!-- Formulario datos personales -->
            <FormDatosPersonales ref="componentPersonales"></FormDatosPersonales>
            <div class="flex flex-col gap-4">
                <!-- Formulario datos institucionales -->
                <FormDatosInstitucionales ref="componentInstitucionales"></FormDatosInstitucionales>
                <!-- Formulario datos de contactos -->
                <FormDatosContactos ref="componentContactos" :showError="showContactError"></FormDatosContactos>
            </div>
        </div>
        <!-- Boton que agrega al usuario -->
        <div class="flex justify-end mt-5">
            <Button type="submit" class="btn-primary" label="Agregar usuario" icon="pi pi-plus"></Button>
        </div>


    </Form>
</template>