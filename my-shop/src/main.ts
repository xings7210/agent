import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Vant from 'vant'
import router from './router'
import App from './App.vue'

// Vant styles
import 'vant/lib/index.css'
// Global styles
import './styles/global.css'
// Mock data - enable for development
import './mock'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(Vant)
app.mount('#app')
