import { createApp } from 'vue'
import router from './router'
import App from './App.vue'
import { createPinia } from 'pinia'
import VueTippy from 'vue-tippy'

import CKEditor from '@ckeditor/ckeditor5-vue';

// css global
import 'vue3-easy-data-table/dist/style.css'
import './assets/css/app.css'
import 'tippy.js/dist/tippy.css'
import 'vue3-form-wizard/dist/style.css'

// js global
import './assets/js/app.js'


const pinia = createPinia()

createApp(App)
.use(pinia)
.use(router)
.use(CKEditor)
.use(VueTippy)
.mount('#app')

