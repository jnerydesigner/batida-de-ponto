import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { getCurrentMonthKey } from '../lib/time'
import type { ActivityPayload, HolidayPayload } from '../types/domain'
import { createHoliday, deleteHoliday, getHolidays } from '../services/holidays'
import {
  createActivity,
  deleteActivity,
  getDailySummary,
  getDayDetails,
  getTodaySummary,
  updateActivity,
} from '../services/time-tracking'

export const queryKeys = {
  dailySummary: (month: string) => ['daily-summary', month] as const,
  todaySummary: ['today-summary'] as const,
  dayDetails: (date: string) => ['day-details', date] as const,
  holidays: ['holidays'] as const,
}

export function useDailySummary() {
  const currentMonth = getCurrentMonthKey()

  return useQuery({
    queryKey: queryKeys.dailySummary(currentMonth),
    queryFn: () => getDailySummary(currentMonth),
  })
}

export function useTodaySummary() {
  return useQuery({
    queryKey: queryKeys.todaySummary,
    queryFn: getTodaySummary,
  })
}

export function useDayDetails(date: string) {
  return useQuery({
    queryKey: queryKeys.dayDetails(date),
    queryFn: () => getDayDetails(date),
  })
}

export function useHolidays() {
  return useQuery({
    queryKey: queryKeys.holidays,
    queryFn: getHolidays,
  })
}

export function useCreateActivity() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: ActivityPayload) => createActivity(payload),
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({ queryKey: ['daily-summary'] })
      void queryClient.invalidateQueries({ queryKey: queryKeys.todaySummary })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dayDetails(variables.date) })
    },
  })
}

export function useUpdateActivity() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: ActivityPayload
      previousDate: string
    }) => updateActivity(id, payload),
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({ queryKey: ['daily-summary'] })
      void queryClient.invalidateQueries({ queryKey: queryKeys.todaySummary })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dayDetails(variables.previousDate) })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dayDetails(variables.payload.date) })
    },
  })
}

export function useDeleteActivity(date: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteActivity(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['daily-summary'] })
      void queryClient.invalidateQueries({ queryKey: queryKeys.todaySummary })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dayDetails(date) })
    },
  })
}

export function useCreateHoliday() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: HolidayPayload) => createHoliday(payload),
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.holidays })
      void queryClient.invalidateQueries({ queryKey: ['daily-summary'] })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dayDetails(variables.date) })
    },
  })
}

export function useDeleteHoliday() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (variables: { id: string; date: string }) => deleteHoliday(variables.id),
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.holidays })
      void queryClient.invalidateQueries({ queryKey: ['daily-summary'] })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dayDetails(variables.date) })
    },
  })
}
