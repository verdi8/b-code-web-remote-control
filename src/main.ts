import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import App from './App.vue'

const pinia = createPinia()
const i18n = createI18n({
  // something vue-i18n options here ...
})

const app = createApp(App)
app.use(pinia)
app.use(i18n)
app.mount('#app')

import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
