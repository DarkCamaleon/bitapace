<script setup>
//VARIABLES GLOBALES
import { storeToRefs } from 'pinia'
import { nextTick, onMounted, ref, watch } from 'vue'
import { usePersonalStore } from '@/stores/personal'
//COMPONENTES PRIME
import { Toolbar } from 'primevue'
//COMPONENTES
import ContactosUsuario from './usuario_detalles/ContactosUsuario.vue'
import AcademicaUsuario from './usuario_detalles/AcademicaUsuario.vue'
import InformacionUsuario from './usuario_detalles/InformacionUsuario.vue'
import PersonalUsuario from './usuario_detalles/PersonalUsuario.vue'
import SelectUsuarios from '@/components/SelectUsuarios.vue'
//COMPOSABLES
import { formatDate } from '@/composable/use_format_date'
import { calcBirthday } from '@/composable/use_birthday'

const usePersonal = usePersonalStore()
const { informacionDatosUsuario, informacionPerfil, informacionInstitucion, informacionContactos } = usePersonal
const { datosUsuario, datosPerfil, datosContactos, datosInstitucion, estado } = storeToRefs(usePersonal)

const userSelected = ref({})
const personalData = ref({})
const academicData = ref({})
const fichaData = ref({})

onMounted(() => {
  estado.value = 'idle'
  datosUsuario.value = []
  datosPerfil.value = []
  datosContactos.value = []
  datosInstitucion.value = []
})

async function cargarUsuario(usuarioId) {
  try {
    personalData.value = {}
    fichaData.value = {}
    academicData.value = {}

    estado.value = 'loading'
    await informacionPerfil(userSelected.value?.USUARIO_ID)
    await informacionContactos(userSelected.value?.USUARIO_ID)
    await informacionInstitucion(userSelected.value?.USUARIO_ID)
    await informacionDatosUsuario(userSelected.value?.USUARIO_ID)

    personalData.value = {
      usuario_id: datosUsuario.value[0].USUARIO_ID,
      rut: datosUsuario.value[0].RUT || '',
      ipe: datosUsuario.value[0].IPE || '',
      nombres: datosUsuario.value[0].NOMBRES || null,
      sexo: datosUsuario.value[0].SEXO || null,
      primer_apellido: datosUsuario.value[0].PRIMER_APELLIDO || null,
      segundo_apellido: datosUsuario.value[0].SEGUNDO_APELLIDO || null,
      direccion: datosUsuario.value[0].DIRECCION || null,
      nombre_social: datosUsuario.value[0].NOMBRE_SOCIAL || 'No definido',
      genero: datosUsuario.value[0].GENERO || 'No definido',
      nacionalidad: datosUsuario.value[0].NACIONALIDAD || null,
      fecha_nacimiento: datosUsuario.value[0].FECHA_NACIMIENTO || null,
      edad: calcBirthday(datosUsuario.value[0].FECHA_NACIMIENTO) || null,
      ultima_modificacion: datosUsuario.value[0].ULTIMA_MODIFICACION || 'Sin modificaciones',
    }

    fichaData.value = {
      usuario_id: datosUsuario.value[0].USUARIO_ID,
      nombres: datosUsuario.value[0].NOMBRES,
      primer_apellido: datosUsuario.value[0].PRIMER_APELLIDO,
      usuario_id: datosUsuario.value[0].USUARIO_ID,
      rut: datosUsuario.value[0].RUT || '',
      ipe: datosUsuario.value[0].IPE || '',
    }

    academicData.value = {
      usuario_id: datosUsuario.value[0].USUARIO_ID,
      correo_institucional: datosContactos.value.find((c) => c.TIPO_ID === '1')?.VALOR || 'No registrado',
      Institucion: datosInstitucion.value[0]?.NOMBRE_INSTITUCION || 'No registrada',
      rol: datosPerfil.value[0].NOMBRE_ROL || 'No registrado',
      ultima_modificacion: datosInstitucion.value[0]?.ULTIMA_MODIFICACION || 'Sin modificaciones',
    }

    estado.value = 'ready'
  } catch (error) {
    console.log(error)
  }
}

watch(userSelected, async () => {
  if (userSelected.value?.USUARIO_ID) {
    await cargarUsuario(userSelected.value.USUARIO_ID)
  }
})
</script>

<template>
  <section class="grid grid-col-1 gap-4">
    <Card>
      <template #title>
        <span class="font-bold"> Ficha del usuario </span>
        <hr class="text-gray-200" />
      </template>
      <template #content>
        <div class="flex flex-col max-w-100">
          <span class="font-bold">Usuario</span>
          <SelectUsuarios v-model="userSelected"></SelectUsuarios>
        </div>
      </template>
    </Card>

    <div v-if="estado === 'idle'"
      class="border border-gray-300 flex flex-col items-center justify-center py-10 text-gray-500 space-y-2 rounded-xl bg-[#FAFAFA]">
      <i class="pi pi-user text-5xl text-gray-300"></i>
      <span class="font-semibold text-gray-600">Selecciona un usuario</span>
      <p class="text-sm text-gray-400">Elige un usuario del menú desplegable para ver su ficha de usuario</p>
    </div>

    <Card v-else-if="estado === 'loading'">
      <template #content>
        <div class="grid grid-cols-1 xl:grid xl:grid-cols-[auto_1fr] gap-4">
          <InformacionUsuario :isloading="estado"></InformacionUsuario>
          <div class="space-y-4 mt-4">
            <PersonalUsuario :isloading="estado"></PersonalUsuario>
            <AcademicaUsuario :isloading="estado"></AcademicaUsuario>
            <ContactosUsuario :isloading="estado"></ContactosUsuario>
          </div>
        </div>
      </template>
    </Card>

    <Card v-else-if="estado === 'ready'" class="p-5">
      <template #content>
        <div class="grid grid-cols-1 xl:grid xl:grid-cols-4 gap-4">
          <InformacionUsuario class="col-span-1 w-full" v-if="userSelected" :value="fichaData" />
          <AcademicaUsuario class="col-span-3 w-full" v-if="userSelected" :value="academicData" />
          <PersonalUsuario class="col-span-4 w-full" v-if="userSelected" :value="personalData"
            :cargar-usuario="cargarUsuario" />
          <ContactosUsuario class="col-span-4" v-if="userSelected" :value="datosContactos" :user="personalData"
            :cargar-usuario="cargarUsuario" />
        </div>
      </template>
    </Card>
  </section>
</template>
