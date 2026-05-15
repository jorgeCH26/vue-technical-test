import type { Tarifa } from '../types/tarifas'

const STORAGE_KEY = 'localTarifas'

export const loadLocalTarifas = (): Tarifa[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as Tarifa[]) : []
  } catch {
    return []
  }
}

export const saveLocalTarifas = (tarifas: Tarifa[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tarifas))
}

export const addLocalTarifa = (tarifa: Tarifa): Tarifa[] => {
  const current = loadLocalTarifas()
  const next = [tarifa, ...current]
  saveLocalTarifas(next)
  return next
}
