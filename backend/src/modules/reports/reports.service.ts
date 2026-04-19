import { Injectable } from '@nestjs/common';
import type { Activity, Holiday } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { WORKDAY_GOAL_MINUTES } from '../../shared/constants/workday.constants';
import { ActivityPeriod } from '../../shared/enums/activity-period.enum';
import {
  currentMonthKey,
  formatWeekdayLabel,
  inferActivityPeriod,
  isSaturday,
  isSunday,
  listDatesForMonth,
  resolveDayStatus,
  todayIsoDate,
} from '../../shared/utils/time.utils';

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async getDailySummary(month?: string) {
    const targetMonth = month ?? currentMonthKey();
    const monthDates = listDatesForMonth(targetMonth);
    const startDate = `${targetMonth}-01`;
    const endDate = monthDates.at(-1) ?? `${targetMonth}-31`;

    const [activities, holidays] = await Promise.all([
      this.prisma.activity.findMany({
        where: {
          date: {
            gte: startDate,
            lte: endDate,
          },
        },
        orderBy: [{ date: 'desc' }, { startTime: 'asc' }],
      }),
      this.prisma.holiday.findMany({
        where: {
          date: {
            gte: startDate,
            lte: endDate,
          },
        },
      }),
    ]);

    const holidaysByDate = new Map(
      holidays.map((holiday) => [holiday.date, holiday]),
    );
    const grouped = activities.reduce<Map<string, Activity[]>>(
      (map, activity) => {
        const current = map.get(activity.date) ?? [];
        current.push(activity);
        map.set(activity.date, current);
        return map;
      },
      new Map(),
    );

    return monthDates
      .map((date) =>
        this.buildSummaryItem(
          date,
          grouped.get(date) ?? [],
          holidaysByDate.get(date),
        ),
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  async getDayDetails(date: string) {
    const [activities, holiday] = await Promise.all([
      this.prisma.activity.findMany({
        where: { date },
        orderBy: { startTime: 'asc' },
      }),
      this.prisma.holiday.findFirst({
        where: { date },
      }),
    ]);

    const totalMinutes = activities.reduce(
      (sum, activity) => sum + activity.durationMinutes,
      0,
    );

    return {
      date,
      weekdayLabel: formatWeekdayLabel(date),
      totalMinutes,
      goalMinutes: WORKDAY_GOAL_MINUTES,
      differenceMinutes: totalMinutes - WORKDAY_GOAL_MINUTES,
      status: resolveDayStatus(totalMinutes),
      isToday: date === todayIsoDate(),
      isSaturday: isSaturday(date),
      isSunday: isSunday(date),
      isHoliday: Boolean(holiday),
      holidayName: holiday?.name ?? null,
      activities,
    };
  }

  private buildSummaryItem(
    date: string,
    activities: Activity[],
    holiday?: Holiday,
  ) {
    const sortedActivities = [...activities].sort((a, b) =>
      a.startTime.localeCompare(b.startTime),
    );
    const morningActivities = sortedActivities.filter(
      (activity) =>
        this.resolveActivityPeriod(activity) === ActivityPeriod.MORNING,
    );
    const afternoonActivities = sortedActivities.filter(
      (activity) =>
        this.resolveActivityPeriod(activity) === ActivityPeriod.AFTERNOON,
    );
    const totalMinutes = sortedActivities.reduce(
      (sum, activity) => sum + activity.durationMinutes,
      0,
    );
    const morningMinutes = morningActivities.reduce(
      (sum, activity) => sum + activity.durationMinutes,
      0,
    );
    const afternoonMinutes = afternoonActivities.reduce(
      (sum, activity) => sum + activity.durationMinutes,
      0,
    );

    return {
      date,
      weekdayLabel: formatWeekdayLabel(date),
      firstEntry: morningActivities[0]?.startTime ?? null,
      firstExit: morningActivities.at(-1)?.endTime ?? null,
      secondEntry: afternoonActivities[0]?.startTime ?? null,
      secondExit: afternoonActivities.at(-1)?.endTime ?? null,
      morningMinutes,
      afternoonMinutes,
      totalMinutes,
      status: resolveDayStatus(totalMinutes),
      isToday: date === todayIsoDate(),
      isSaturday: isSaturday(date),
      isSunday: isSunday(date),
      isHoliday: Boolean(holiday),
      holidayName: holiday?.name ?? null,
      activitiesCount: sortedActivities.length,
    };
  }

  private resolveActivityPeriod(activity: Activity) {
    return (
      (activity.period as ActivityPeriod | null) ??
      inferActivityPeriod(activity.startTime)
    );
  }
}
