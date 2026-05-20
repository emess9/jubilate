import { createApp } from 'vue'
import App from './App.vue'
import router from './router/router' // Asegurate de que coincida con tus mayúsculas/minúsculas de la carpeta
import './style.css'

// Se crea la app pasando como parámetro el componente raíz
const app = createApp(App)

// Agregamos el router
app.use(router)

// Montamos la app en el html
app.mount('#app')
