<template>
  <div class="space-y-4">
    <FullScreenLoader v-if="loading" message="Consultando…" hint="Esperando respuesta del servicio" />

    <div class="card bg-base-100 border">
      <div class="card-body">
        <h2 class="card-title">Consulta</h2>

        <div class="flex flex-col md:flex-row gap-2 items-start md:items-end">
          <label class="form-control w-full md:w-64">
            <div class="label"><span class="label-text">ID de tarifa</span></div>
            <input
              v-model="idTarifaInput"
              type="number"
              class="input input-bordered w-full"
              placeholder="Ej. 12"
              min="0"
              :disabled="loading"
            />
          </label>

          <button class="btn btn-primary text-white" :disabled="loading" @click="onSearch">
            <span v-if="loading" class="loading loading-spinner"></span>
            Buscar
          </button>

          <button class="btn btn-secondary text-white" :disabled="loading" @click="onClear">Limpiar</button>
        </div>
      </div>
    </div>

    <div v-if="!loading && results.length === 0" class="card bg-base-100 border">
      <div class="card-body">
        <div class="opacity-80">Sin resultados.</div>
      </div>
    </div>

    <TarifaList v-else-if="!loading" :tarifas="results" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import TarifaList from '../components/TarifaList.vue'
import FullScreenLoader from '../components/FullScreenLoader.vue'
import type { TarifaWithSource } from '../types/tarifas'
import { loadLocalTarifas } from '../storage/localTarifas'
import { toNumberOrNaN } from '../utils/validators'
import { useToasts } from '../composables/useToasts'
import { useTarifasStore } from '../stores/tarifasStore'

const { push } = useToasts()
const tarifasStore = useTarifasStore()

const idTarifaInput = ref<string>('')
const localTarifas = ref<TarifaWithSource[]>([])

const loading = computed(() => tarifasStore.loading)

const apiTarifas = computed<TarifaWithSource[]>(() =>
  tarifasStore.apiTarifas.map(t => ({ ...t, __source: 'api' as const })),
)

const results = computed(() => {
  const api = apiTarifas.value
  const local = localTarifas.value
  return [...api, ...local]
})

const onSearch = async () => {
  const idTarifa = toNumberOrNaN(idTarifaInput.value)
  if (!Number.isFinite(idTarifa) || idTarifa <= 0) {
    push('error', 'Ingresa un ID Tarifa válido')
    return
  }

  try {
    await tarifasStore.searchByIdTarifa(idTarifa)

    const localAll = loadLocalTarifas()
    const localMatches = localAll.filter(t => Number(t.idTarifa) === Number(idTarifa))
    localTarifas.value = localMatches.map(t => ({ ...t, __source: 'local' as const }))

    if (tarifasStore.apiTarifas.length === 0 && localTarifas.value.length === 0) {
      push('info', 'No se encontró información para ese ID')
    }
  } catch (e) {
    localTarifas.value = []
    push(
      'error',
      `Error consultando endpoint: ${tarifasStore.error ?? (e instanceof Error ? e.message : 'desconocido')}`,
    )
  }
}

const onClear = () => {
  idTarifaInput.value = ''
  localTarifas.value = []
  tarifasStore.clear()
}
</script>
