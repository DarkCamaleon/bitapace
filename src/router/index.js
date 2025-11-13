import { createRouter, createWebHistory } from 'vue-router'

// VISTA LOGIN

// VISTA USUARIOS
import UsuariosView from '@/view/usuarios/UsuariosView.vue'
import RegistroUsuarios from '@/view/usuarios/registro_usuarios/RegistroUsuarios.vue'
import ListadoUsuarios from '@/view/usuarios/listado_usuarios/ListadoUsuarios.vue'
import FichaUsuario from '@/view/usuarios/ficha_usuario/FichaUsuario.vue'
// VISTA CURSOS
import CursosView from '@/view/cursos/CursosView.vue'
import ListadoCursos from '@/view/cursos/listado_cursos/ListadoCursos.vue'
import RegistroCursos from '@/view/cursos/registro_cursos/RegistroCursos.vue'

// VISTA INSTITUCIONES
import InstitucionesView from '@/view/instituciones/InstitucionesView.vue'
import ListadoInstituciones from '@/view/instituciones/listado_instituciones/ListadoInstituciones.vue'

// VISTA MANTENEDORES
import MantenedorView from '@/view/mantenedor/MantenedorView.vue'

// VISTA ACTIVIDADES
import ActividadesView from '@/view/actividades/ActividadesView.vue'
import DetalleActividad from '@/view/actividades/detalle_actividad/DetalleActividad.vue'
import CalendarioActividades from '@/view/actividades/calendario_actividades/CalendarioActividades.vue'
import DetalleActividadModal from '@/view/actividades/detalle_actividad/DetalleActividadModal.vue'

const base = window.location.pathname.split('/').slice(0, 3).join('/') || '/'
// import.meta.env.BASE_URL
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: '/mantenedor',
    //   name: 'Mantenedor',
    //   component: MantenedorView,
    //   meta: {
    //     icon: 'M440-280h80l12-60q12-5 22.5-10.5T576-364l58 18 40-68-46-40q2-14 2-26t-2-26l46-40-40-68-58 18q-11-8-21.5-13.5T532-620l-12-60h-80l-12 60q-12 5-22.5 10.5T384-596l-58-18-40 68 46 40q-2 14-2 26t2 26l-46 40 40 68 58-18q11 8 21.5 13.5T428-340l12 60Zm40-120q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z',
    //   },
    // },
    {
      path: '/instituciones',
      name: 'Instituciones',
      component: InstitucionesView,
      meta: {
        icon: 'M80-120v-720h400v160h400v560H80Zm80-80h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm160 480h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm160 480h320v-400H480v80h80v80h-80v80h80v80h-80v80Zm160-240v-80h80v80h-80Zm0 160v-80h80v80h-80Z',
      },
      children: [
        {
          path: 'listadoinstituciones',
          name: 'Listado de instituciones',
          component: ListadoInstituciones,
          meta: { main: 'Instituciones' },
        },
      ],
    },
    {
      path: '/cursos',
      name: 'Cursos',
      component: CursosView,
      meta: {
        icon: 'M480-120 200-272v-240L40-600l440-240 440 240v320h-80v-276l-80 44v240L480-120Zm0-332 274-148-274-148-274 148 274 148Zm0 241 200-108v-151L480-360 280-470v151l200 108Zm0-241Zm0 90Zm0 0Z',
      },
      children: [
        {
          path: 'listadocursos',
          name: 'Listado de cursos',
          component: ListadoCursos,
          meta: { main: 'Cursos' },
        },
      ],
    },
    {
      path: '/usuario',
      name: 'Usuarios',
      component: UsuariosView,
      meta: {
        icon: 'M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z',
      },
      children: [
        {
          path: 'agregarusuario',
          name: 'Agregar usuario',
          component: RegistroUsuarios,
          meta: { main: 'Usuarios' },
        },
        // {
        //   path: 'listadousuarios',
        //   name: 'Listado de usuarios',
        //   component: ListadoUsuarios,
        //   meta: { main: 'Usuarios' },
        // },
        {
          path: 'fichausuario',
          name: 'Ficha usuario',
          component: FichaUsuario,
          meta: { main: 'Usuarios' },
        },
      ],
    },
    {
      path: '/actividades',
      name: 'Actividades',
      component: ActividadesView,
      meta: {
        icon: 'm368-320 112-84 110 84-42-136 112-88H524l-44-136-44 136H300l110 88-42 136ZM160-160q-33 0-56.5-23.5T80-240v-135q0-11 7-19t18-10q24-8 39.5-29t15.5-47q0-26-15.5-47T105-556q-11-2-18-10t-7-19v-135q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v135q0 11-7 19t-18 10q-24 8-39.5 29T800-480q0 26 15.5 47t39.5 29q11 2 18 10t7 19v135q0 33-23.5 56.5T800-160H160Zm0-80h640v-102q-37-22-58.5-58.5T720-480q0-43 21.5-79.5T800-618v-102H160v102q37 22 58.5 58.5T240-480q0 43-21.5 79.5T160-342v102Zm320-240Z',
      },
      children: [
        {
          path: 'detalleActividad',
          name: 'Detalle de actividades',
          component: DetalleActividad,
          meta: { main: 'Actividades' },
        },
        {
          path: 'gestionActividades',
          name: 'Calendario',
          component: CalendarioActividades,
          meta: { main: 'Actividades' },
        },
        {
          path: 'detalle/:actividadId',
          name: 'DetalleActividad',
          component: DetalleActividadModal,
          meta: { hidden: true, main: 'Actividades' },
        },
      ],
    },
  ],
})

export default router
