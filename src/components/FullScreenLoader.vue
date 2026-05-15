<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-base-200/80 backdrop-blur-sm"
    role="alert"
    aria-live="polite"
    aria-busy="true"
  >
    <div class="card bg-base-100 border shadow-sm">
      <div class="card-body items-center text-center gap-3">
        <div class="relative w-24 h-24">
          <div
            class="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"
          ></div>
          <div
            class="absolute inset-2 rounded-full border-4 border-secondary border-b-transparent animate-[spin_1.2s_linear_infinite] [animation-direction:reverse]"
          ></div>
        </div>

        <div class="font-semibold">{{ message }}</div>
        <div v-if="hint" class="text-sm opacity-80">{{ hint }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{ message?: string; hint?: string }>(),
  {
    message: 'Cargando…',
    hint: '',
  },
)
</script>
