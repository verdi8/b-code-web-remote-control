import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import App from './ui/App.vue'
import packageJson from '../package.json'

const pinia = createPinia()
const i18n = createI18n({
  // something vue-i18n options here ...
})

const app = createApp(App)
app.config.globalProperties.version = packageJson.version
app.use(pinia)
app.use(i18n)
app.mount('#app')

import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootswatch/dist/sandstone/bootstrap.min.css'

/* add fontawesome core */
import { library } from '@fortawesome/fontawesome-svg-core'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'

library.add(fas)
