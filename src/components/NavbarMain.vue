<script setup>
import logoAplicacion from '@/assets/image/logo-preview.png'
import Badge from 'primevue/badge'
import { Avatar } from 'primevue'
</script>

<template>
  <nav
    class="w-full flex justify-between items-center pt-5 pb-15 bg-linear-to-r from-[#036cad] to-[#0ea5be] min-h-[60px]">
    <div class="mb-5 flex flex-1 justify-between items-center px-7">
      <img :src="logoAplicacion" alt="Logo de la aplicación" class="w-[297px] h-[80px]" />
      <!-- 
      <div class="flex items-center gap-3 pr-5">
        <Avatar label="IR" shape="circle" class="w-12 h-12 border border-gray-500"></Avatar>
        <div class="flex flex-col">
          <span class="text-white font-semibold text-shadow-2xs">Sebastian Ignacio Ireland Dierks</span>
          <div class="flex items-center gap-2">
            <span class="font-bold text-gray-700 text-[14px]">Funcionario</span>
            <Badge severity="secondary" size="small"><i
                class="pi pi-arrow-right-arrow-left me-2 text-[10px]"></i>Cambiar</Badge>
          </div>
        </div>
      </div> -->
    </div>
  </nav>
</template>
