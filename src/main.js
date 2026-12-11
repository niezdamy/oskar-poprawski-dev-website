import { createApp } from 'vue'
import '@fontsource-variable/archivo/wdth.css'
import './styles/main.css'
import App from './App.vue'
import { i18n, syncLocalePath } from './i18n.js'

syncLocalePath(i18n.global.locale.value)
createApp(App).use(i18n).mount('#app')
