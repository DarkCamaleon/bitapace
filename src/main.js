import { createApp } from 'vue'
import { createPinia } from 'pinia'

import '@/assets/style/main.css'
import es from './locales/es'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'

import App from './App.vue'
import router from './router'

// Componentes Globales PrimeVue
import { Form, FormField } from '@primevue/forms'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Select from 'primevue/select'
import SelectButton from 'primevue/selectbutton'

export const app = createApp(App)
const pinia = createPinia()

app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: '.my-app-dark',
      cssLayer: {
        name: 'primevue',
        order: 'base, theme , primevue',
      },
    },
  },
  locale: es,
})

// Registrando Componentes
app.component('Card', Card)
app.component('Button', Button)
app.component('Form', Form)
app.component('Select', Select)
app.component('FormField', FormField)
app.component({ name: 'SelectButton', SelectButton })

//
app.use(router)
app.use(pinia)

app.mount('#app')
