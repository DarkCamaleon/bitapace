<script setup>
import { defineAsyncComponent, onMounted, ref, watch } from 'vue'
import { Temporal } from 'temporal-polyfill'
import { ScheduleXCalendar } from '@schedule-x/vue'
import {
    createCalendar,
    createViewDay,
    createViewMonthAgenda,
    createViewMonthGrid,
    createViewWeek,
} from '@schedule-x/calendar'
import '@schedule-x/theme-default/dist/index.css'
import 'temporal-polyfill/global'
import { createEventsServicePlugin } from '@schedule-x/events-service'
import { createEventModalPlugin } from '@schedule-x/event-modal'
import { h } from 'vue'

import DetalleEvento from './DetalleEvento.vue'

import { useActividadesStore } from '@/stores/actividades'
import { storeToRefs } from 'pinia'

const eventsServicePlugin = createEventsServicePlugin();
const eventModal = createEventModalPlugin()

const useAcatividades = useActividadesStore()
const { llamarActividadesVigentes } = useAcatividades;
const { actividades } = storeToRefs(useAcatividades);

const selectedDate = ref(null)
const visible = ref(false);
const actividadesFormateadas = ref()
const today = new Date();

const AgregarEvento = defineAsyncComponent(() => import('@/view/actividades/calendario_actividades/AgregarEvento.vue'))
const modalForm = (date = null) => {
    selectedDate.value = date;
    visible.value = true;
}

function convertOldDateTimeStringToZonedDateTime(fechaStr) {
    const [fecha, hora] = fechaStr.split(' ')
    const [dia, mes, anio] = fecha.split('/')
    const [horas, minutos] = hora.split(':')

    const plainDate = Temporal.PlainDateTime.from({
        year: parseInt(anio),
        month: parseInt(mes),
        day: parseInt(dia),
        hour: parseInt(horas),
        minute: parseInt(minutos),
    });

    return Temporal.ZonedDateTime.from({
        year: plainDate.year,
        month: plainDate.month,
        day: plainDate.day,
        hour: plainDate.hour,
        minute: plainDate.minute,
        timeZone: 'UTC'
    })


}


onMounted(async () => {
    await llamarActividadesVigentes();

    if (!Array.isArray(actividades.value)) return;

    actividadesFormateadas.value = actividades.value.map((a) => ({
        id: a.ACTIVIDAD_ID,
        title: a.NOMBRE_ACTIVIDAD,
        start: convertOldDateTimeStringToZonedDateTime(a.HORARIO_INICIO),
        end: convertOldDateTimeStringToZonedDateTime(a.HORARIO_TERMINO),
    }));
    eventsServicePlugin.set(actividadesFormateadas.value);
});

watch(actividades, (newValue) => {
    if (newValue) {
        actividadesFormateadas.value = newValue.map((a) => ({
            id: a.ACTIVIDAD_ID,
            title: a.NOMBRE_ACTIVIDAD,
            start: convertOldDateTimeStringToZonedDateTime(a.HORARIO_INICIO),
            end: convertOldDateTimeStringToZonedDateTime(a.HORARIO_TERMINO)
        }));
        eventsServicePlugin.set(actividadesFormateadas.value);
    }
},
);

const calendarApp = createCalendar({
    locale: 'es-ES',
    plugins: [eventsServicePlugin, eventModal],
    selectedDate: Temporal.PlainDate.from('2025-11-19'),
    views: [
        createViewMonthGrid(),
        // createViewMonthAgenda(),
        // createViewWeek(),
        // createViewDay(),
    ],
    events: [],
    callbacks: {
        onClickDate(date) { modalForm(date); },
        onRender() {
            const calendarHeader = document.querySelector(".sx__calendar-header");
            const btn = document.createElement('button')
            btn.textContent = 'Agregar Actividad';
            btn.className = 'sx__today-button sx__ripple my-extra-btn';
            btn.onclick = () => modalForm();
            calendarHeader.appendChild(btn);
        },
    }
})

const modalPersonalizado = {
    eventModal: ({ calendarEvent }) => {
        return h(DetalleEvento, { calendarEvent })
    }
}



</script>

<template>
    <div class="">
        <ScheduleXCalendar v-if="calendarApp" :calendar-app="calendarApp" :custom-components="modalPersonalizado" />
    </div>
    <AgregarEvento v-model="visible"></AgregarEvento>
</template>

<style scope>
.sx-vue-calendar-wrapper {
    width: auto;
    max-width: 100vw;
    height: 800px;
    max-height: 90vh;
}

.sx-month-grid .sx-day {
    cursor: default !important;
}

.sx__month-grid-day:hover {
    background-color: #e7e7e7;
    cursor: pointer;

}
</style>