import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/ingresar', component: Login },
  { path: '/crear-cuenta', component: Register },
]

// Creamos el router con la configuración simple que ya conocés
const router = createRouter({
  routes,
  history: createWebHistory(),
})

// Exportamos el router para usarlo en main.js
export default router
