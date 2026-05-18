<template>
  <div class="min-h-screen flex items-center justify-center bg-brand-bg px-4 font-sans">
    <div class="max-w-md w-full bg-white rounded-3xl shadow-sm border border-brand-surface p-10">
      <div class="text-center mb-10">
        <h1 class="text-6xl font-modak text-brand-dark tracking-tight mb-8">Crear cuenta</h1>
        <p class="text-gray-400 mt-2 font-medium">Unite a la comunidad JUBILATE.</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-6">
        <div>
          <label class="block text-sm font-bold text-brand-dark mb-2 ml-1">Nombre</label>
          <input
            type="text"
            placeholder="Juan Pérez"
            class="w-full px-5 py-4 rounded-2xl bg-brand-surface border-2 border-transparent focus:border-brand-blue focus:bg-white transition-all outline-none text-brand-dark font-medium"
          />
        </div>

        <div>
          <label class="block text-sm font-bold text-brand-dark mb-2 ml-1">Email</label>
          <input
            type="email"
            placeholder="nombre@ejemplo.com"
            class="w-full px-5 py-4 rounded-2xl bg-brand-surface border-2 border-transparent focus:border-brand-blue focus:bg-white transition-all outline-none text-brand-dark font-medium"
          />
        </div>

        <div>
          <label class="block text-sm font-bold text-brand-dark mb-2 ml-1">Contraseña</label>
          <input
            type="password"
            placeholder="Mínimo 8 caracteres"
            class="w-full px-5 py-4 rounded-2xl bg-brand-surface border-2 border-transparent focus:border-brand-blue focus:bg-white transition-all outline-none text-brand-dark font-medium"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-brand-accent hover:bg-orange-600 text-white font-bold py-4 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-brand-accent/20"
        >
          Crear cuenta
        </button>
      </form>

      <div class="mt-8 text-center text-sm font-medium">
        <span class="text-gray-400">¿Ya estas registrado?</span>
        <router-link
          to="/login"
          class="ml-2 text-brand-blue hover:text-brand-dark transition-colors"
        >
          Iniciá sesión
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
const handleRegister = () => {
  console.log('Register click')
}
</script>
