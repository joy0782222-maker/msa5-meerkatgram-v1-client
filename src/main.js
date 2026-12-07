import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/router.js'

createApp(App) // 시작
.use(router)
.mount('#app') // 끗
