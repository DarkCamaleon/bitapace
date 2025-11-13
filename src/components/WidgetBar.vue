<script setup>
import { ref } from 'vue'
// import DialogCalendar from '@/components/DialogCalendarComponent.vue';

const visible = ref(false)
const isOpen = ref(false)

const toggleWidget = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <button @click="toggleWidget" class="fixed rounded-l-lg top-1/2 bg-linear-to-r from-[#036cad] to-cyan-500 text-white p-4 shadow-lg transition-all duration-300" :class="isOpen ? 'right-[300px]' : 'right-0'">
    <i class="pi" :class="[isOpen ? 'pi-chevron-right' : 'pi-th-large', 'text-sm']"></i>
  </button>

  <div class="fixed top-0 right-0 h-screen w-[300px] border-l-2 border-gray-200 bg-gray-50 shadow-lg transform transition-transform duration-300" :class="isOpen ? 'translate-x-0' : 'translate-x-full'">
    <div class="p-5 flex flex-col gap-4 h-full">
      <span class="mt-3 font-semibold text-lg"><i class="pi pi-sparkles p-3 bg-linear-to-r from-[#036cad] to-cyan-500 text-white rounded-2xl me-2"></i>Widgets</span>
      <hr class="border-t opacity-20 p-0" />
      <div @click="visible = true" class="cursor-pointer">
        <Card class="border border-gray-200">
          <template #content>
            <i class="pi pi-calendar px-2 text-blue-700"></i>
            <span class="font-bold flex items-center">Calendario</span>
            <div class="border border-gray-200 rounded-md hover:bg-gray-100 transition-colors duration-100 flex flex-col items-center justify-center p-6">
              <img src="../assets/image/widget-calendar.png" alt="img" class="w-10 h-10" />
              <span class="text-gray-400 font-medium pt-1">Ver calendario</span>
            </div>
          </template>
        </Card>
      </div>
      <a href="#">
        <Card class="border border-gray-200 hover:bg-violet-100 transition-colors duration-100">
          <template #content>
            <span class="font-bold flex items-center"><i class="pi pi-question-circle px-2 text-violet-700"></i>Ver FAQ</span>
          </template>
        </Card>
      </a>
    </div>
  </div>
  <!-- <DialogCalendar v-model:visible="visible" /> -->
</template>

<style>
.widget-bar {
  width: 0px;
  height: 100vh;
  padding: 0px;
  overflow: hidden;
  transition: width 0.3s ease;
}

.widget-bar.is-open {
  width: 250px;
  padding: 1rem;
  height: 100vh;
}
</style>
