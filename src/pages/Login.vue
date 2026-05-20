<script>
import LoginForm from '../components/LoginForm.vue'

export default {
  name: 'Login',
  components: { LoginForm },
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
      <LoginForm />

      <p class="mt-8 text-center text-sm font-medium">
        <span class="text-gray-400">¿No tenés cuenta?</span>
        <RouterLink
          to="/crear-cuenta"
          class="ml-2 text-brand-blue hover:text-brand-dark font-semibold transition-colors"
        >
          Registrate acá
        </RouterLink>
      </p>
    </div>
  </div>
</template>
