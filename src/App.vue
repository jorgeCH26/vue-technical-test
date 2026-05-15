<template>
  <div class="min-h-screen bg-base-200">
    <ToastHost />

    <div class="max-w-5xl mx-auto p-6 space-y-4">
      <header class="flex flex-col md:flex-row md:items-center gap-3 md:justify-between">
        <div>
          <h1 class="text-3xl font-bold">Gestión de Tarifas</h1>
          <p class="text-sm opacity-70">Consulta y alta de registros</p>
        </div>
        <AppTabs />
      </header>

      <main>
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppTabs from './components/AppTabs.vue'
import ToastHost from './components/ToastHost.vue'
// Removed the tab ref as it is no longer needed with RouterView
</script>