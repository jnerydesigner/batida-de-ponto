import { DayStatus } from '../enums/day-status.enum';
import { ActivityPeriod } from '../enums/activity-period.enum';
import { WORKDAY_GOAL_MINUTES } from '../constants/workday.constants';

export function toMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function calculateDurationMinutes(startTime: string, endTime: string) {
  return toMinutes(endTime) - toMinutes(startTime);
}

export function resolveDayStatus(totalMinutes: number): DayStatus {
  if (totalMinutes < WORKDAY_GOAL_MINUTES) {
    return DayStatus.INCOMPLETE;
  }

  if (totalMinutes === WORKDAY_GOAL_MINUTES) {
    return DayStatus.COMPLETE;
  }

  return DayStatus.EXCEEDED;
}

export function isSaturday(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay() === 6;
}

export function isSunday(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay() === 0;
}

export function formatWeekdayLabel(date: string) {
  const formatter = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    timeZone: 'UTC',
  });
  const weekday = formatter.format(new Date(`${date}T00:00:00Z`));
  return weekday.charAt(0).toUpperCase() + weekday.slice(1);
}

export function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

export function inferActivityPeriod(time: string) {
  return toMinutes(time) < 13 * 60
    ? ActivityPeriod.MORNING
    : ActivityPeriod.AFTERNOON;
}

export function currentMonthKey() {
  return todayIsoDate().slice(0, 7);
}

export function listDatesForMonth(month: string) {
  const [year, monthNumber] = month.split('-').map(Number);
  const firstDay = new Date(Date.UTC(year, monthNumber - 1, 1));
  const dates: string[] = [];

  for (
    let cursor = firstDay;
    cursor.getUTCMonth() === monthNumber - 1;
    cursor = new Date(
      Date.UTC(
        cursor.getUTCFullYear(),
        cursor.getUTCMonth(),
        cursor.getUTCDate() + 1,
      ),
    )
  ) {
    dates.push(cursor.toISOString().slice(0, 10));
  }

  return dates;
}
