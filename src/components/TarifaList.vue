<template>
  <div class="space-y-3">
    <TarifaDetails v-for="t in tarifas" :key="makeKey(t)" :tarifa="t" />
  </div>
</template>

<script setup lang="ts">
import type { TarifaWithSource } from '../types/tarifas'
import TarifaDetails from './TarifaDetails.vue'

defineProps<{ tarifas: TarifaWithSource[] }>()

const makeKey = (t: TarifaWithSource) => `${t.__source}-${t.idTarifa}-${t.fh_ultima_modificacion}`
</script>
