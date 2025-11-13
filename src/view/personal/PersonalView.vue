<script setup>
//VARIABLES GLOBALES
import { nextTick, ref } from 'vue'
//COMPONENTES PRIME
import { Toolbar } from 'primevue'
//COMPONENTES
import PersonalUsuario from './personal_usuario/PersonalUsuario.vue'
import AcademicaUsuario from './academica_usuario/AcademicaUsuario.vue'
import ContactosUsuario from './contactos_usuario/ContactosUsuario.vue'
import FichaUsuario from './ficha_usuario/FichaUsuario.vue'
import SelectUsuarios from '@/components/SelectUsuarios.vue'
//COMPOSABLES
import { instance } from '@/composable/axios_instance'
import { formatDate } from '@/composable/use_format_date'
import { calcBirthday } from '@/composable/use_birthday'
import { fa, is } from 'zod/v4/locales'

const userSelected = ref({})
const personalData = ref({})
const academicData = ref({})
const fichaData = ref({})

const institucion = ref({})
const contacts = ref([])
const user = ref({})
const rol = ref({})

const isEditing = ref(false)
const state = ref('idle') // 'idle' | 'loading' | 'ready'
const isLoading = ref(false)

const getUsuario = async () => {
  if (!userSelected.value) return

  try {
    // await new Promise(resolve => setTimeout(resolve, 500))

    const dataUser = await instance({ url: 'Usuario/', method: 'GET', params: { id: userSelected.value?.USUARIO_ID } })
    user.value = dataUser.data?.message[0]

    const dataRolUser = await instance({ url: 'Roles/Usuario', method: 'GET', params: { usuario: userSelected.value?.USUARIO_ID } })
    rol.value = dataRolUser.data?.message[0]

    const dataContact = await instance({ url: 'Usuario/Contactos', method: 'GET', params: { usuario: userSelected.value?.USUARIO_ID } })
    contacts.value = dataContact.data?.message || []

    const dataInstitucion = await instance({ url: 'Instituciones/Usuario', method: 'GET', params: { usuario: userSelected.value?.USUARIO_ID } })
    institucion.value = dataInstitucion.data?.message[0] || []

    return { institucion: institucion.value, contacts: contacts.value, user: user.value, rol: rol.value }
  } catch (err) {
    console.error('Error:', err)
    throw err
  }
}

const setUserData = () => {
  personalData.value = {
    usuario_id: user.value.USUARIO_ID,
    rut: user.value.RUT,
    ipe: user.value.IPE,
    nombres: user.value.NOMBRES,
    sexo: user.value.SEXO || null,
    primer_apellido: user.value.PRIMER_APELLIDO,
    segundo_apellido: user.value.SEGUNDO_APELLIDO,
    direccion: user.value.DIRECCION || null,
    nombre_social: user.value.GENERO || null,
    nacionalidad: user.value.NACIONALIDAD || null,
    fecha_nacimiento: formatDate(user.value.FECHA_NACIMIENTO) || null,
    edad: calcBirthday(formatDate(user.value.FECHA_NACIMIENTO)) || null,
    ultima_modificacion: formatDate(user.value.ULTIMA_MODIFICACION) || 'Sin modificaciones',
  }

  fichaData.value = {
    usuario_id: user.value.USUARIO_ID,
    nombres: user.value.NOMBRES,
    primer_apellido: user.value.PRIMER_APELLIDO,
    usuario_id: user.value.USUARIO_ID,
    rut: user.value.RUT || '',
    ipe: user.value.IPE || '',
  }

  academicData.value = {
    usuario_id: user.value.USUARIO_ID,
    correo_institucional: contacts.value.find((c) => c.CONTACTO_ID === '1')?.VALOR || 'No registrado',
    Institucion: institucion.value.NOMBRE_INSTITUCION || 'No registrada',
    rol: rol.value.NOMBRE_ROL || 'No registrado',
    ultima_modificacion: formatDate(institucion.value.ULTIMA_MODIFICACION) || 'Sin modificaciones',
  }
}

const searchUser = async () => {
  if (!userSelected.value) return

  state.value = 'loading'
  await nextTick()

  try {
    await getUsuario()

    setUserData()

    state.value = 'ready'
  } catch (err) {
    console.error('Error en searchUser:', err)
    state.value = 'error'
  }
}

const refreshUserData = async () => {
  console.log('Refrescando datos del usuario...')
  try {
    await getUsuario()
    setUserData()
    console.log('Datos del usuario actualizados')
  } catch (err) {
    console.error('Error al refrescar datos:', err)
  }
}
</script>

<template>
  <section class="-mt-15 mx-auto space-y-4">
    <Toolbar class="p-5">
      <template #start>
        <SelectUsuarios @change="searchUser" v-model="userSelected"></SelectUsuarios>
      </template>
      <template #center>
        <div></div>
      </template>
      <template #end> </template>
    </Toolbar>

    <Card v-if="state === 'idle'">
      <template #content>
        <div class="flex justify-center border-3 border-gray-300 border-dashed rounded-sm bg-gray-50">
          <div class="mx-5 mt-20 mb-20 flex flex-col items-center gap-2">
            <i class="pi pi-user text-6xl"></i>
            <span class="font-bold text-2xl">Selecciona un usuario</span>
            <p class="font-semibold text-gray-400">Elige un usuario del menú desplegable para ver su información detallada</p>
          </div>
        </div>
      </template>
    </Card>

    <div v-else-if="state === 'loading'" class="grid grid-cols-[auto_1fr] gap-4">
      <FichaUsuario :isloading="isLoading"></FichaUsuario>
      <div class="space-y-4">
        <PersonalUsuario :isloading="isLoading"></PersonalUsuario>
        <AcademicaUsuario :isloading="isLoading"></AcademicaUsuario>
        <ContactosUsuario :isloading="isLoading"></ContactosUsuario>
      </div>
    </div>

    <div v-else-if="state === 'ready'" class="grid grid-cols-[auto_1fr] gap-4">
      <FichaUsuario :value="fichaData" />
      <div class="space-y-4">
        <PersonalUsuario :value="personalData" @refreshUserData="refreshUserData" />
        <AcademicaUsuario :value="academicData" />
        <ContactosUsuario :value="contacts" :user="personalData" @refreshUserData="refreshUserData" />
      </div>
    </div>
  </section>
</template>
