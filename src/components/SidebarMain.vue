<script setup>
import { RouterLink } from 'vue-router'
import { sweetAlert } from '@/composable/sweet_alert'
import { ref } from 'vue'
import Divider from 'primevue/divider'

const visible = ref(false)

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar')
  sidebar.classList.toggle('close')
}

const showAlert = () => {
  this.$swal.fire({
    title: '¿Estás Seguro?',
    text: 'Cerrarás sesión de tu cuenta.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#006ead',
    cancelButtonColor: '#ca1d5c',
    confirmButtonText: 'Sí, cerrar sesión',
  })
}
</script>

<template>
  <aside class="border-r-2 border-gray-200 flex flex-col close" id="sidebar">
    <nav>
      <ul>
        <li>
          <img class="logo-img logo-img-light" src="@/assets/image/Logo_unap_color_sm.webp" alt="Logo UNAP" />
          <img class="logo-img logo-img-dark" src="../assets/image/Logo_unap_blanco_sm.webp" alt="Logo UNAP" />
          <button @click="toggleSidebar" title="Contraer">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3">
              <path d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z" />
            </svg>
          </button>
        </li>
        <li>
          <a class="close" title="Expandir">
            <button @click="toggleSidebar">
              <svg onClick xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3">
                <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
              </svg>
            </button>
          </a>
        </li>
        <li class="active overflow-hidden">
          <RouterLink to="/">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3">
              <path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z" />
            </svg>
            <span class="font-semibold">Bitacora</span>
          </RouterLink>
        </li>
        <li class="overflow-hidden">
          <RouterLink to="/formularios">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3">
              <path
                d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z"
              />
            </svg>
            <span class="font-semibold">Registro de personal</span>
          </RouterLink>
        </li>
        <li class="overflow-hidden">
          <RouterLink to="/instituciones">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3">
              <path
                d="M720-400v-120H600v-80h120v-120h80v120h120v80H800v120h-80Zm-360-80q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM40-160v-112q0-34 17.5-62.5T104-378q62-31 126-46.5T360-440q66 0 130 15.5T616-378q29 15 46.5 43.5T680-272v112H40Zm80-80h480v-32q0-11-5.5-20T580-306q-54-27-109-40.5T360-360q-56 0-111 13.5T140-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T440-640q0-33-23.5-56.5T360-720q-33 0-56.5 23.5T280-640q0 33 23.5 56.5T360-560Zm0-80Zm0 400Z"
              />
            </svg>
            <span class="font-semibold">Instituciones</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
    <div class="mx-1 mt-auto mb-1">
      <Divider></Divider>
      <a type="button" id="dl-icon" title="Cambiar Tema" data-bs-toggle="popover" data-bs-custom-class="custom-popover" data-bs-placement="bottom" data-bs-content="Modo Noche.">
        <svg class="dark-mode" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3">
          <path d="M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Zm0-80q88 0 158-48.5T740-375q-20 5-40 8t-40 3q-123 0-209.5-86.5T364-660q0-20 3-40t8-40q-78 32-126.5 102T200-480q0 116 82 198t198 82Zm-10-270Z" />
        </svg>
        <svg class="light-mode" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff">
          <path
            d="M480-280q-83 0-141.5-58.5T280-480q0-83 58.5-141.5T480-680q83 0 141.5 58.5T680-480q0 83-58.5 141.5T480-280ZM200-440H40v-80h160v80Zm720 0H760v-80h160v80ZM440-760v-160h80v160h-80Zm0 720v-160h80v160h-80ZM256-650l-101-97 57-59 96 100-52 56Zm492 496-97-101 53-55 101 97-57 59Zm-98-550 97-101 59 57-100 96-56-52ZM154-212l101-97 55 53-97 101-59-57Z"
          />
        </svg>
        <span>Cambiar Tema</span>
      </a>
      <a @click="showAlert()" class="exit-button">
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3">
          <path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z" />
        </svg>
        <span>Salir</span>
      </a>
    </div>
  </aside>
</template>

<style>
:root {
  --sidebar-base-clr: #fff;
  --sidebar-line-clr: #e6e6ef;
  --sidebar-text-clr: #445267;
  --sidebar-hover-clr: #f2f2f2;
  --sidebar-accent-clr: #046cae;
  --sidebar-secondary-text-clr: #b0b3c1;

  .logo-img-dark {
    display: none;
  }

  svg.dark-mode {
    display: none;
  }
}

#sidebar {
  box-sizing: border-box;
  background-color: var(--sidebar-base-clr);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .logo-img {
    margin-top: 10px;
    width: 80%;
    height: auto;
  }

  ul li:first-child {
    display: inline;
    transition: 300ms ease-in-out;
    border-radius: 0.5em;
    padding: 1em;
    text-decoration: none;
    color: var(--sidebar-text-clr);
    display: flex;
    align-items: center;
    overflow: hidden;
    gap: 1em;
  }

  ul a {
    border-radius: 0px;
    justify-items: center;
  }

  .exit-button {
    overflow: hidden;
    border-radius: 0px;
  }

  hr {
    border-color: var(--sidebar-text-clr);
  }
}

#sidebar ul {
  list-style: none;
  padding: 0;
}

#sidebar ul li.active a {
  background-color: var(--sidebar-hover-clr);
  border-right: 3px solid var(--sidebar-accent-clr);
  border-radius: 0px;
  color: var(--sidebar-accent-clr);

  svg {
    fill: var(--sidebar-accent-clr);
  }
}

#sidebar button {
  background: none;
  color: inherit;
  border: none;
  padding: 0;
  font: inherit;
  cursor: pointer;
  outline: inherit;
}

#sidebar a {
  border-radius: 0;
  padding: 0.85em;
  text-decoration: none;
  color: var(--sidebar-text-clr);
  display: flex;
  align-items: center;
  overflow: hidden;
  gap: 1em;
}

#sidebar svg {
  flex-shrink: 0;
  fill: var(--sidebar-text-clr);
}

#sidebar a span {
  flex-grow: 1;
}

#sidebar a:hover {
  background-color: var(--sidebar-hover-clr);
}
</style>
