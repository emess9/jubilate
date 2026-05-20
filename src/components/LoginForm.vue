<script>
import { login } from '../services/auth'

export default {
  name: 'LoginForm',
  data() {
    return {
      user: {
        email: '',
        password: '',
      },
      loading: false,
      errorMessage: '',
    }
  },
  methods: {
    async handleSubmit() {
      try {
        this.loading = true
        this.errorMessage = ''

        await login({
          email: this.user.email,
          password: this.user.password,
        })

        // Redirigir al home o la página interna de Jubilate
        this.$router.push('/')
      } catch (error) {
        console.error('Error al iniciar sesión:', error)
        this.errorMessage = 'Email o contraseña incorrectos. Intentá de nuevo.'
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6 w-full">
    <div
      v-if="errorMessage"
      class="p-4 bg-red-50 text-red-600 border border-red-100 rounded-xl text-sm font-medium text-center"
    >
      {{ errorMessage }}
    </div>

    <div>
      <label for="login-email" class="block text-sm font-bold text-brand-dark mb-2 ml-1"
        >Correo electrónico</label
      >
      <input
        type="email"
        id="login-email"
        class="w-full px-5 py-4 rounded-2xl bg-brand-surface border-2 border-transparent focus:border-brand-blue focus:bg-white transition-all outline-none text-brand-dark font-medium"
        placeholder="estudiante@davinci.edu.ar"
        v-model="user.email"
        required
      />
    </div>

    <div>
      <label for="login-password" class="block text-sm font-bold text-brand-dark mb-2 ml-1"
        >Contraseña</label
      >
      <input
        type="password"
        id="login-password"
        class="w-full px-5 py-4 rounded-2xl bg-brand-surface border-2 border-transparent focus:border-brand-blue focus:bg-white transition-all outline-none text-brand-dark font-medium"
        placeholder="••••••••"
        v-model="user.password"
        required
      />
    </div>

    <button
      type="submit"
      class="w-full bg-brand-blue hover:bg-brand-dark disabled:bg-gray-300 text-white font-bold py-4 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-brand-blue/20"
      :disabled="loading"
    >
      {{ loading ? 'Ingresando...' : 'Iniciar Sesión' }}
    </button>
  </form>
</template>
