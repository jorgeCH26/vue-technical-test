import axios from 'axios'

const DEFAULT_BASE_URL = '/api'

export const createBaseUrl = (): string => {
  const envUrl = import.meta.env.VITE_API_BASE_URL as string | undefined
  const base = envUrl && envUrl.trim().length > 0 ? envUrl : DEFAULT_BASE_URL
  return base.replace(/\/+$/, '')
}

export const http = axios.create({
  baseURL: createBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
})
