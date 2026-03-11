import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config'
import piniaPluginPersistedState from 'pinia-plugin-persistedstate'
import { createPinia } from 'pinia'
import setupPrimeVue from './utils/primevue'

// 1. IMPORTAR ESTILOS DE Tailwind
import './assets/main.css' 

// 2. ESTILOS DE PRIMEVUE

import 'primevue/resources/themes/saga-blue/theme.css'
import 'primevue/resources/primevue.css'
import 'primeicons/primeicons.css'

const app = createApp(App)
setupPrimeVue(app)
//creamos la instancia de pinia
const pinia = createPinia()
// hacemos que el objeto vue(app) use pinia
pinia.use(piniaPluginPersistedState) 
app.use(pinia)
app.use(router)
app.use(PrimeVue)
app.mount('#app')