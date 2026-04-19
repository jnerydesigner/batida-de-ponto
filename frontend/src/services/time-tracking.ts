import { getCurrentMonthKey, getTodayIsoDate, minutesToHHmm } from '../lib/time'
import type { Activity, ActivityPayload, DailySummaryItem, DayDetails, DayStatus, TodaySummary } from '../types/domain'
import { apiRequest } from './api'

export async function getDailySummary(month = getCurrentMonthKey()) {
  return apiRequest<DailySummaryItem[]>(`/reports/daily-summary?month=${month}`)
}

export async function getTodaySummary(): Promise<TodaySummary> {
  const details = await getDayDetails(getTodayIsoDate())

  return {
    totalMinutes: details.totalMinutes,
    goalMinutes: details.goalMinutes,
    differenceMinutes: details.differenceMinutes,
    status: details.status,
    activitiesCount: details.activities.length,
  }
}

export async function getDayDetails(date: string): Promise<DayDetails> {
  return apiRequest<DayDetails>(`/reports/day-details/${date}`)
}

export async function createActivity(payload: ActivityPayload) {
  return apiRequest<Activity>('/activities', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateActivity(id: string, payload: ActivityPayload) {
  return apiRequest<Activity>(`/activities/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function deleteActivity(id: string) {
  return apiRequest<{ success: boolean }>(`/activities/${id}`, {
    method: 'DELETE',
  })
}

export function getStatusLabel(status: DayStatus) {
  if (status === 'COMPLETE') return 'Completo'
  if (status === 'EXCEEDED') return 'Excedido'
  return 'Incompleto'
}

export function getDifferenceLabel(differenceMinutes: number) {
  if (differenceMinutes === 0) return 'Meta de 8h atingida'
  if (differenceMinutes > 0) return `${minutesToHHmm(differenceMinutes)} acima da meta`
  return `${minutesToHHmm(Math.abs(differenceMinutes))} para completar 8h`
}
