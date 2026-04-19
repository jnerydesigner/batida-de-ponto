export type DayStatus = 'INCOMPLETE' | 'COMPLETE' | 'EXCEEDED'

export type HolidayType = 'national' | 'local' | 'company'
export type ActivityPeriod = 'morning' | 'afternoon'

export interface Activity {
  id: string
  date: string
  startTime: string
  endTime: string
  period?: ActivityPeriod
  description: string
  durationMinutes: number
  createdAt: string
  updatedAt: string
}

export interface Holiday {
  id: string
  name: string
  date: string
  type: HolidayType
  description?: string
  createdAt: string
  updatedAt: string
}

export interface DailySummaryItem {
  date: string
  weekdayLabel: string
  firstEntry: string | null
  firstExit: string | null
  secondEntry: string | null
  secondExit: string | null
  morningMinutes: number
  afternoonMinutes: number
  totalMinutes: number
  status: DayStatus
  isToday: boolean
  isSaturday: boolean
  isSunday: boolean
  isHoliday: boolean
  holidayName: string | null
  activitiesCount: number
}

export interface DayDetails {
  date: string
  weekdayLabel: string
  totalMinutes: number
  goalMinutes: number
  differenceMinutes: number
  status: DayStatus
  isToday: boolean
  isSaturday: boolean
  isSunday: boolean
  isHoliday: boolean
  holidayName: string | null
  activities: Activity[]
}

export interface TodaySummary {
  totalMinutes: number
  goalMinutes: number
  differenceMinutes: number
  status: DayStatus
  activitiesCount: number
}

export interface ActivityPayload {
  date: string
  startTime: string
  endTime: string
  period: ActivityPeriod
  description: string
}

export interface HolidayPayload {
  name: string
  date: string
  type: HolidayType
  description?: string
}
