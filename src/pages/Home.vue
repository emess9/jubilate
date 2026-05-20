<template>
  <div
    class="min-h-screen flex flex-col items-center justify-center bg-brand-bg px-4 font-sans text-center"
  >
    <h1 class="text-7xl font-modak text-brand-dark tracking-tight mb-4">JUBILATE</h1>

    <div v-if="activeUser.id" class="space-y-6">
      <p class="text-3xl text-gray-700 font-medium max-w-lg">
        Bienvenido, <span class="text-brand-blue font-bold">{{ activeUser.name }}</span>
      </p>
      <p class="text-sm text-gray-400">Sesión iniciada con: {{ activeUser.email }}</p>

      <div class="pt-4">
        <button
          @click="handleLogout"
          class="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-[1.02]"
        >
          Cerrar Sesión
        </button>
      </div>
    </div>

    <div v-else>
      <p class="text-2xl text-gray-600 font-medium mb-12 max-w-lg">
        Tu plan de retiro inteligente, simple y a tu medida.
      </p>

      <div class="flex flex-col sm:flex-row gap-6 w-full max-w-md mx-auto">
        <RouterLink
          to="/ingresar"
          class="flex-1 text-center bg-brand-blue hover:bg-brand-dark text-white font-bold py-4 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-brand-blue/20"
        >
          Iniciar Sesión
        </RouterLink>

        <RouterLink
          to="/crear-cuenta"
          class="flex-1 text-center bg-brand-accent hover:bg-orange-600 text-white font-bold py-4 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-brand-accent/20"
        >
          Registrarme
        </RouterLink>
      </div>
    </div>

    <p class="mt-16 text-sm text-gray-400">© 2024 JUBILATE. Todos los derechos reservados.</p>
  </div>
</template>

<script>
import { subscribeToAuthStateChanges, logout } from '../services/auth'

export default {
  name: 'Home',
  data() {
    return {
      // Estado local para guardar los datos del usuario conectado
      activeUser: {
        id: null,
        email: null,
        name: null,
      },
    }
  },
  methods: {
    async handleLogout() {
      try {
        await logout()
        // Al cerrar sesión, el observador actualizará activeUser.id a null
        // y la pantalla volverá automáticamente a mostrar los botones de ingreso
      } catch (error) {
        console.error('Error al cerrar sesión:', error)
      }
    },
  },
  mounted() {
    // Nos suscribimos a los cambios de auth para capturar el nombre del usuario al entrar
    subscribeToAuthStateChanges((user) => {
      this.activeUser = user
    })
  },
}
</script>
