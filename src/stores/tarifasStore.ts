import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Tarifa, TarifaApiResponse } from '../types/tarifas'
import { fetchTarifasByIdTarifa } from '../services/tarifasApi'

export const useTarifasStore = defineStore('tarifas', () => {
  const lastSearchedIdTarifa = ref<number | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const apiResponse = ref<TarifaApiResponse | null>(null)
  const apiTarifas = ref<Tarifa[]>([])

  const clear = () => {
    lastSearchedIdTarifa.value = null
    loading.value = false
    error.value = null
    apiResponse.value = null
    apiTarifas.value = []
  }

  const searchByIdTarifa = async (idTarifa: number) => {
    lastSearchedIdTarifa.value = idTarifa
    loading.value = true
    error.value = null
    apiResponse.value = null
    apiTarifas.value = []

    try {
      const { tarifas, raw } = await fetchTarifasByIdTarifa(idTarifa)
      apiResponse.value = raw
      apiTarifas.value = tarifas
      return tarifas
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Error desconocido'
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    lastSearchedIdTarifa,
    loading,
    error,
    apiResponse,
    apiTarifas,
    searchByIdTarifa,
    clear,
  }
})
