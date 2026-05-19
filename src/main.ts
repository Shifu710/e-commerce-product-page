import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import Vant from 'vant'
import App from './App.vue'
import { router } from './router'
import 'element-plus/dist/index.css'
import 'vant/lib/index.css'
import './style.css'

createApp(App).use(createPinia()).use(router).use(ElementPlus).use(Vant).mount('#app')
