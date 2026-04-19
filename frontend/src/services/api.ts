const API_BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

interface ApiErrorPayload {
  message?: string | string[]
  error?: string
  statusCode?: number
}

function normalizeUrl(path: string) {
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

function toErrorMessage(payload: ApiErrorPayload | null, fallback: string) {
  if (!payload) return fallback
  if (Array.isArray(payload.message)) return payload.message.join(', ')
  if (typeof payload.message === 'string') return payload.message
  if (typeof payload.error === 'string') return payload.error
  return fallback
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(normalizeUrl(path), {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    let payload: ApiErrorPayload | null = null

    try {
      payload = (await response.json()) as ApiErrorPayload
    } catch {
      payload = null
    }

    throw new Error(toErrorMessage(payload, 'Não foi possível concluir a operação.'))
  }

  if (response.status === 204) {
    return undefined as T
  }

  const text = await response.text()
  return (text ? (JSON.parse(text) as T) : undefined) as T
}
