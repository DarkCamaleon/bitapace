<script setup>
import { ref, onMounted } from 'vue'
import { useActividadesStore } from '@/stores/actividades'
import { storeToRefs } from 'pinia'

import actualizarActividad from './actualizarActividad.vue'

const props = defineProps({
    calendarEvent: Object,
})

const useActividades = useActividadesStore()
const { detalleActividad } = useActividades
const { actividad } = storeToRefs(useActividades)

const visible = ref(false);

onMounted(async () => {
    await detalleActividad(props.calendarEvent.id)
})

const editActividad = () => {
    visible.value = true
}

</script>

<template>
    <div v-if="actividad && Object.keys(actividad).length"
        class="p-5 rounded-lg shadow-xl bg-white border border-gray-300">
        <div class="flex justify-between items-center mb-4">
            <div class="flex gap-3">
                <div class="sx__event-modal__color-icon sx__event-icon"
                    style="background-color: var(--sx-color-primary-container)">
                </div>
                <h3 class="text-sm font-semibold">
                    {{ actividad.NOMBRE_ACTIVIDAD }}
                </h3>
            </div>
            <div class="flex gap-4">
                <Button icon="pi pi-pencil"
                    class="p-button-rounded p-button-text p-button-secondary transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-indigo-400/40"
                    @click="editActividad" size="small" />

            </div>
        </div>

        <div class="flex items-center sx__has-icon sx__event-modal__time">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="sx__event-icon">
                <path d="M12 8V12L15 15" stroke="var(--sx-internal-color-text)" stroke-width="2"
                    stroke-linecap="round" />
                <circle cx="12" cy="12" r="9" stroke="var(--sx-internal-color-text)" stroke-width="2" />
            </svg>
            <div>
                {{ actividad.HORARIO_INICIO }} – {{ actividad.HORARIO_TERMINO }}
            </div>
        </div>
    </div>

    <div v-else class="p-5 text-gray-400 text-center">
        Cargando información...
    </div>

    <actualizarActividad v-if="actividad && Object.keys(actividad).length > 0" v-model="visible" :data="actividad">
    </actualizarActividad>
</template>
