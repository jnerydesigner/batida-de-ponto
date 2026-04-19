const weekdayFormatter = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'long',
  timeZone: 'UTC',
})

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeZone: 'UTC',
})

const longDateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

const currentTimeFormatter = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

export function getTodayIsoDate() {
  return new Date().toISOString().slice(0, 10)
}

export function getCurrentMonthKey() {
  return getTodayIsoDate().slice(0, 7)
}

export function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`))
}

export function formatLongDate(date: string) {
  return longDateFormatter.format(new Date(`${date}T00:00:00Z`))
}

export function formatCurrentTime(date: Date) {
  return currentTimeFormatter.format(date)
}

export function formatWeekday(date: string) {
  const weekday = weekdayFormatter.format(new Date(`${date}T00:00:00Z`))
  return weekday.charAt(0).toUpperCase() + weekday.slice(1)
}

export function toMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export function minutesToHHmm(totalMinutes: number) {
  const signal = totalMinutes < 0 ? '-' : ''
  const absolute = Math.abs(totalMinutes)
  const hours = Math.floor(absolute / 60)
  const minutes = absolute % 60

  return `${signal}${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

export function calculateDurationMinutes(startTime: string, endTime: string) {
  return toMinutes(endTime) - toMinutes(startTime)
}

export function isWeekend(date: string) {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay()
  return day === 0 || day === 6
}

export function isSaturday(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay() === 6
}

export function isSunday(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay() === 0
}

export function compareIsoDesc(a: string, b: string) {
  return b.localeCompare(a)
}
