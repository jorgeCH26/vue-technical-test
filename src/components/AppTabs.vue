<template>
  <div role="tablist" class="tabs tabs-boxed">
    <RouterLink
      role="tab"
      class="tab"
      :class="route.name === 'consulta' ? 'tab-active' : ''"
      to="/consulta"
    >
      Consulta
    </RouterLink>
    <RouterLink
      role="tab"
      class="tab"
      :class="route.name === 'alta' ? 'tab-active' : ''"
      to="/alta"
    >
      Alta
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>
