import type { AltaTarifaDraft } from '../types/alta'

const STORAGE_KEY = 'altaTarifaDraft'

export const loadAltaTarifaDraft = (): AltaTarifaDraft | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as unknown
    return parsed && typeof parsed === 'object' ? (parsed as AltaTarifaDraft) : null
  } catch {
    return null
  }
}

export const saveAltaTarifaDraft = (draft: AltaTarifaDraft): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
}

export const clearAltaTarifaDraft = (): void => {
  localStorage.removeItem(STORAGE_KEY)
}
