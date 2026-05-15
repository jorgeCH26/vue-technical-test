<template>
  <div class="toast toast-top toast-center z-50">
    <div
      v-for="t in toasts"
      :key="t.id"
      class="alert"
      :class="{
        'alert-success': t.kind === 'success',
        'alert-error': t.kind === 'error',
        'alert-info': t.kind === 'info',
      }"
    >
      <span>{{ t.message }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useToasts } from '../composables/useToasts'

const { toasts } = useToasts()
</script>
