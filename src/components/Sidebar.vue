<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const routes = useRouter().options.routes

const is_expanded = ref(localStorage.getItem('is_expanded') === 'true')
const dark_mode = ref(false)
const open_menu = ref([])

const ToggleMenu = () => {
  is_expanded.value = !is_expanded.value
  localStorage.setItem('is_expanded', is_expanded.value)
}

const ToggleSubmenu = (submenu) => {
  if (is_expanded.value) {
    open_menu.value[submenu] = !open_menu.value[submenu]
  } else if (!is_expanded.value && !open_menu.value[submenu]) {
    is_expanded.value = !is_expanded.value
    open_menu.value[submenu] = !open_menu.value[submenu]
  } else if (!is_expanded.value && open_menu.value[submenu]) {
    is_expanded.value = !is_expanded.value
  }
}

const ToggleDarkMode = () => {
  document.documentElement.classList.toggle('dark-mode')
  dark_mode.value = !dark_mode.value
}

const base = import.meta.env.BASE_URL
</script>
<template>
  <aside :class="`${is_expanded ? 'is-expanded w-70 fixed' : 'w-[calc(2rem+24px)]'} flex z-99 sticky top-0 md:z-auto flex-col bg-sidebar-base text-sidebar-text h-screen duration-200 ease-out pt-[1rem]`">
    <div class="px-[1rem]">
      <img v-if="is_expanded" class="justify-self-center h-14 w-auto object-cover mb-[2rem]" :src="`${base}${dark_mode ? 'unap-blanco.webp' : 'unap-color.webp'}`" alt="Unap" />
    </div>

    <div :class="`${is_expanded ? '' : 'hover:bg-sidebar-hover mb-[60px]'}`">
      <button @click="ToggleMenu" :class="`${is_expanded ? 'absolute -right-4 top-7.5 bg-sidebar-base rounded-full border hover:border-sidebar-accent border-gray-500' : 'py-2 px-[1rem]'} group`">
        <svg :class="`${is_expanded ? 'rotate-180' : ''} fill-sidebar-text group-hover:fill-sidebar-accent duration-300`" xmlns="http://www.w3.org/2000/svg" :height="`${is_expanded ? '30px' : '24px'}`" viewBox="0 -960 960 960">
          <path d="m242-200 200-280-200-280h98l200 280-200 280h-98Zm238 0 200-280-200-280h98l200 280-200 280h-98Z" />
        </svg>
      </button>
    </div>

    <div class="" v-for="(currentroute, index) in routes">
      <router-link v-if="!currentroute.children" :to="currentroute.path" :class="`${currentroute.path == route.path ? 'bg-sidebar-hover fill-sidebar-accent text-sidebar-accent border-r-4 border-sidebar-accent' : 'fill-sidebar-text text-sidebar-text'} hover:bg-sidebar-hover flex py-2 px-[1rem] `">
        <svg class="shrink-0" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px">
          <path :d="currentroute.meta.icon" />
        </svg>
        <span class="pl-2" v-if="is_expanded">
          {{ currentroute.name }}
        </span>
      </router-link>

      <div v-else class="flex flex-col group">
        <button @click="ToggleSubmenu(index)" :class="`${route.meta.main == currentroute.name ? 'text-sidebar-accent fill-sidebar-accent' : 'fill-sidebar-text'} flex py-2 px-[1rem] hover:bg-sidebar-hover`">
          <svg class="shrink-0" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px">
            <path :d="currentroute.meta.icon" />
          </svg>

          <span class="pl-2" v-if="is_expanded">
            {{ currentroute.name }}
          </span>
          <svg v-if="is_expanded" :class="`${open_menu[index] ? 'rotate-[-180deg]' : ''} fill-sidebar-text ml-auto duration-300`" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px">
            <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z" />
          </svg>
        </button>
        <transition name="fade">
          <ul v-if="open_menu[index] && is_expanded">
            <li v-for="(submenuitem, index2) in currentroute.children.filter((c) => !c.meta?.hidden)">
              <router-link :class="`${submenuitem.path == route.path ? 'bg-sidebar-hover text-sidebar-accent border-r-4 border-sidebar-accent fill-sidebar-accent' : 'text-sidebar-text fill-sidebar-text'} hover:bg-sidebar-hover text-sm flex py-1 pl-[calc(1rem+24px)] pr-[1rem]`" :to="`${currentroute.path}/${submenuitem.path}`">
                <span class="pl-2">
                  {{ submenuitem.name }}
                </span>
              </router-link>
            </li>
          </ul>
        </transition>
      </div>
    </div>
    <!-- 
    <div @click="ToggleDarkMode"
      class="hover:bg-sidebar-hover fill-sidebar-text hover:text-sidebar-accent hover:fill-sidebar-accent flex py-2 px-[1rem] cursor-pointer mt-auto">
      <svg class="shrink-0" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px">
        <path :d="`${dark_mode
          ? 'M480-360q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Zm0 80q-83 0-141.5-58.5T280-480q0-83 58.5-141.5T480-680q83 0 141.5 58.5T680-480q0 83-58.5 141.5T480-280ZM200-440H40v-80h160v80Zm720 0H760v-80h160v80ZM440-760v-160h80v160h-80Zm0 720v-160h80v160h-80ZM256-650l-101-97 57-59 96 100-52 56Zm492 496-97-101 53-55 101 97-57 59Zm-98-550 97-101 59 57-100 96-56-52ZM154-212l101-97 55 53-97 101-59-57Zm326-268Z'
          : 'M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Zm0-80q88 0 158-48.5T740-375q-20 5-40 8t-40 3q-123 0-209.5-86.5T364-660q0-20 3-40t8-40q-78 32-126.5 102T200-480q0 116 82 198t198 82Zm-10-270Z'
          }`" />
      </svg>
      <span v-if="is_expanded" class="pl-2"> {{ !dark_mode ? 'Dark Mode' : 'Light Mode' }} </span>
    </div>
    <div
      class="hover:bg-sidebar-hover fill-sidebar-text hover:text-sidebar-accent hover:fill-sidebar-accent flex py-2 px-[1rem] cursor-pointer">
      <svg class="shrink-0" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px">
        <path
          d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z" />
      </svg>
      <span v-if="is_expanded" class="pl-2"> Salir </span>
    </div> -->
  </aside>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: transform 200ms ease-out;
  transform-origin: top;
}

.fade-enter-from,
.fade-leave-to {
  transform: scaleY(0);
}

.fade-enter-to,
.fade-leave-from {
  transform: scaleY(1);
}
</style>
