<script setup>
import { RouterView } from 'vue-router'
// import SidebarMain from './components/SidebarMain.vue';
import NavbarMain from './components/NavbarMain.vue'
import WidgetBar from './components/WidgetBar.vue'
import FooterMain from './components/FooterMain.vue'
import Sidebar from './components/Sidebar.vue'
// import authorizationError from "";
</script>

<template>
  <Sidebar />
  <main class="flex flex-col min-h-screen">
    <header>
      <NavbarMain />
    </header>
    <div class="xl:mx-2 2xl:mx-15 mb-16">
      <router-view />
    </div>
    <!-- <WidgetBar /> -->
    <footer
      class="border-t mt-auto xl:relative xl:bottom-0 xl:left-[var(--sidebar-width,0px)] xl:right-0 w-full shadow-sm">
      <FooterMain />
    </footer>
  </main>
</template>
