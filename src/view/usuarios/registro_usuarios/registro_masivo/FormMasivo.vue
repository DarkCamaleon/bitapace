<script setup>
// VARIABLES GLOBALES 
import { ref, watch } from 'vue';

// COMPONENTES PRIME
import Message from 'primevue/message'
import FileUpload from 'primevue/fileupload';
import { useUsuariosStore } from '@/stores/funciones';
//COMPONENTES 
import LogErrores from './LogErrores.vue';
// COMPOSABLES
import SelectGeneralidades from '@/components/SelectGeneralidades.vue';
import { sweetAlert } from '@/composable/sweet_alert';
import { instance } from '@/composable/axios_instance';
const useUsuarios = useUsuariosStore();
const institucionSelected = ref(null);
const upload = ref(null);
const mensajeError = ref("");
const mensajeServidor = ref("");
const btnSubir = ref(false)
const fileLimit = ref(1)
const errores = ref(null);
const error = ref(null);

const beforeUpload = (event) => {
    error.value = false
    errores.value = null
    if (!institucionSelected.value) {
        event.xhr.abort();
        mensajeError.value = 'Debe seleccionar una institución antes de subir el archivo.';
        return;
    }
    event.formData.append('institucion', parseInt(institucionSelected.value));

    mensajeServidor.value = '';
    mensajeError.value = '';
};
// formatear el log cuando se suba otro archivo
const onUpload = async (event) => {
    try {
        await useUsuarios.cargarUsuarios(true)

        let response = null
        try {
            response = event.xhr.response
        } catch (e) {
            response = event.xhr.response
        }

        sweetAlert.success({
            title: 'Carga exitosa',
            text: response?.message || 'El archivo se procesó correctamente.'
        })

        setInterval(
            upload.value?.clear()

            , 800);
    } catch (error) {
        sweetAlert.handleAxiosError(error)
    }
}


watch(institucionSelected, () => {
    mensajeError.value = ''
})

const onError = (event) => {
    error.value = true
    errores.value = null
    let text = 'Hubo un error en la carga del archivo.'
    if (event?.xhr?.response) {
        try {
            errores.value = JSON.parse(event.xhr.response)
            text = errores?.message || text
        } catch (e) {
            text = event.xhr.response
        }
    }

    sweetAlert.error({
        title: 'Error al subir',
        text
    })
}

const handleUpload = (uploadFn) => {
    if (!institucionSelected.value) {
        mensajeError.value = 'Debe seleccionar una institución antes de subir el archivo.'
        return
    }

    if (!upload.value?.files?.length) {
        mensajeServidor.value = 'Debe seleccionar un archivo antes de subir.'
        return
    }
    if (upload.value?.files?.length > 1) {
        mensajeServidor.value = 'No se admite más de un archivo.'
        return
    }

    errores.value = null;
    uploadFn()
    upload.value.files = [];
}

const getPlantilla = async () => {
    try {
        const response = await instance('Usuarios/Plantilla', { responseType: 'blob' });
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url

        link.setAttribute('download', 'plantilla.xlsx')
        document.body.appendChild(link)
        link.click()
        link.remove()
        window.URL.revokeObjectURL(url)

    } catch (error) {
        console.error('Error descargando archivo:', error)
    }
};
const env = import.meta.env.VITE_API_URL

</script>


<template>
    <FileUpload ref="upload" name="file" :url="env + `Usuarios/RegistroMasivo/`" mode="advanced" :fileLimit="fileLimit"
        :maxFileSize="1000000" :withCredentials="false" @before-upload="beforeUpload" @upload="onUpload"
        @error="onError">
        <template #header="slotProps">
            <div class="flex flex-col gap-2">
                <div class="flex flex-wrap justify-between w-full gap-3">
                    <Button @click="slotProps.chooseCallback" label="Seleccionar" :class="'btn-secondary'"
                        icon="pi pi-plus" :disabled="btnSubir" />
                    <Button @click="handleUpload(slotProps.uploadCallback)" label="Subir" class="btn-secondary"
                        icon="pi pi-upload" :disabled="!institucionSelected" />

                    <div class="flex flex-col w-full xl:w-[30rem]">
                        <SelectGeneralidades v-model="institucionSelected" type="instituciones" />
                    </div>
                    <Button label="Plantilla" class="btn-secondary" icon="pi pi-file" @click="getPlantilla" />
                </div>

                <Transition name="fade">
                    <Message v-if="mensajeError" severity="warn" variant="simple" :closable="false"
                        class="w-full text-center !mt-1 !p-1 !text-sm">
                        {{ mensajeError }}
                    </Message>
                </Transition>
                <Transition name="fade">
                    <Message v-if="mensajeServidor" :severity="mensajeServidor.includes('éxito') ? 'success' : 'error'"
                        variant="simple" :closable="false" class="w-full text-center !mt-1 !p-1 !text-sm">
                        {{ mensajeServidor }}
                    </Message>
                </Transition>
            </div>
        </template>
        <template #empty>
            <div
                class="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                <i class="pi pi-upload text-4xl text-gray-500 mb-3"></i>
                <p class="text-gray-600 font-medium">
                    Arrastra y suelta tus archivos aquí
                </p>
                <p class="text-sm text-gray-400">
                    Formatos permitidos(.xlsx)
                </p>
            </div>
        </template>
    </FileUpload>

    <LogErrores v-if="error" :errores="errores"></LogErrores>
</template>

<style scoped>
:deep(.p-fileupload-file-thumbnail) {
    display: none;
}
</style>
