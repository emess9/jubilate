<script>
import { register } from '../services/auth'

export default {
  name: 'Register',
  data() {
    return {
      user: {
        name: '',
        email: '',
        password: '',
      },
      loading: false,
      errorMessage: '',
      successMessage: '',
    }
  },
  methods: {
    async handleSubmit() {
      try {
        this.loading = true
        this.errorMessage = ''
        this.successMessage = ''

        await register({
          email: this.user.email,
          password: this.user.password,
          name: this.user.name,
        })

        this.successMessage = '¡Cuenta creada! Redirigiendo...'

        // Modificá la ruta de redirección según tu router (ej: '/' o '/dashboard')
        setTimeout(() => {
          this.$router.push('/')
        }, 1500)
      } catch (error) {
        console.error('Error al registrarse:', error)
        this.errorMessage =
          error.message || 'Hubo un problema al crear la cuenta. Intentá con otro mail.'
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-brand-bg px-4 font-sans">
    <div
      class="max-w-md w-full bg-white rounded-3xl shadow-sm border border-brand-surface p-10 flex flex-col items-center"
    >
      <RouterLink to="/" class="group block mb-2 cursor-pointer select-none">
        <h1
          class="text-6xl font-modak text-brand-dark tracking-tight transition-colors group-hover:text-brand-blue"
        >
          JUBILATE
        </h1>
      </RouterLink>
      <p class="text-sm text-gray-400 font-medium mb-8">Construí tu futuro hoy</p>

      <div
        v-if="errorMessage"
        class="w-full mb-4 p-4 bg-red-50 text-red-600 border border-red-100 rounded-xl text-sm font-medium text-center"
      >
        {{ errorMessage }}
      </div>
      <div
        v-if="successMessage"
        class="w-full mb-4 p-4 bg-green-50 text-emerald-600 border border-green-100 rounded-xl text-sm font-medium text-center"
      >
        {{ successMessage }}
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-6 w-full">
        <div>
          <label for="name" class="block text-sm font-bold text-brand-dark mb-2 ml-1"
            >Tu nombre</label
          >
          <input
            type="text"
            id="name"
            class="w-full px-5 py-4 rounded-2xl bg-brand-surface border-2 border-transparent focus:border-brand-blue focus:bg-white transition-all outline-none text-brand-dark font-medium"
            placeholder="Leonardo Da Vinci"
            v-model="user.name"
            required
          />
        </div>

        <div>
          <label for="email" class="block text-sm font-bold text-brand-dark mb-2 ml-1"
            >Correo electrónico</label
          >
          <input
            type="email"
            id="email"
            class="w-full px-5 py-4 rounded-2xl bg-brand-surface border-2 border-transparent focus:border-brand-blue focus:bg-white transition-all outline-none text-brand-dark font-medium"
            placeholder="estudiante@davinci.edu.ar"
            v-model="user.email"
            required
          />
        </div>

        <div>
          <label for="password" class="block text-sm font-bold text-brand-dark mb-2 ml-1"
            >Contraseña</label
          >
          <input
            type="password"
            id="password"
            class="w-full px-5 py-4 rounded-2xl bg-brand-surface border-2 border-transparent focus:border-brand-blue focus:bg-white transition-all outline-none text-brand-dark font-medium"
            placeholder="••••••••"
            v-model="user.password"
            minlength="6"
            required
          />
        </div>

        <button
          type="submit"
          class="w-full bg-brand-accent hover:bg-orange-600 disabled:bg-gray-300 text-white font-bold py-4 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-brand-accent/20"
          :disabled="loading"
        >
          {{ loading ? 'Creando...' : 'Crear Cuenta' }}
        </button>
      </form>

      <p class="mt-8 text-center text-sm font-medium">
        <span class="text-gray-400">¿Ya sos parte?</span>
        <RouterLink
          to="/ingresar"
          class="ml-2 text-brand-blue hover:text-brand-dark font-semibold transition-colors"
        >
          Iniciá sesión acá
        </RouterLink>
      </p>
    </div>
  </div>
</template>
