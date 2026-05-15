import { computed, ref } from 'vue'

export type ToastKind = 'success' | 'error' | 'info'

export type Toast = {
  id: string
  kind: ToastKind
  message: string
}

const makeId = (): string => `${Date.now()}-${Math.random().toString(16).slice(2)}`

const toastsRef = ref<Toast[]>([])

export const useToasts = () => {
  const toasts = computed(() => toastsRef.value)

  const push = (kind: ToastKind, message: string, timeoutMs = 3500) => {
    const toast: Toast = { id: makeId(), kind, message }
    toastsRef.value = [...toastsRef.value, toast]

    window.setTimeout(() => {
      toastsRef.value = toastsRef.value.filter(t => t.id !== toast.id)
    }, timeoutMs)
  }

  const clear = () => {
    toastsRef.value = []
  }

  return { toasts, push, clear }
}
