import type { Holiday, HolidayPayload } from '../types/domain'
import { apiRequest } from './api'

export async function getHolidays() {
  return apiRequest<Holiday[]>('/holidays')
}

export async function createHoliday(payload: HolidayPayload) {
  return apiRequest<Holiday>('/holidays', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function deleteHoliday(id: string) {
  return apiRequest<{ success: boolean }>(`/holidays/${id}`, {
    method: 'DELETE',
  })
}

export function getHolidayTypeLabel(type: Holiday['type']) {
  if (type === 'company') return 'Interno'
  if (type === 'local') return 'Local'
  return 'Nacional'
}
