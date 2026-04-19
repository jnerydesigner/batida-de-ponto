import { Activity, Clock3, TrendingUp } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { useDailySummary, useTodaySummary } from '../../../hooks/use-time-tracking'
import { minutesToHHmm } from '../../../lib/time'
import { getDifferenceLabel } from '../../../services/time-tracking'
import { StatusBadge } from '../../../components/shared/status-badge'

export function TodaySummaryCard() {
  const { data } = useTodaySummary()
  const { data: monthlySummary } = useDailySummary()

  const totalMinutes = data?.totalMinutes ?? 0
  const goalMinutes = data?.goalMinutes ?? 480
  const monthlyTotalMinutes =
    monthlySummary?.reduce((sum, day) => sum + day.totalMinutes, 0) ?? 0
  const progress = Math.min((totalMinutes / goalMinutes) * 100, 100)

  return (
    <Card className="bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(221,225,255,0.52))]">
      <CardHeader className="pb-2">
        <div className="mb-2 flex items-center justify-between">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
            <Clock3 className="h-5 w-5" />
          </div>
          <StatusBadge status={data?.status ?? 'INCOMPLETE'} />
        </div>
        <CardTitle>Resumo do dia atual</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <p className="text-sm text-on-surface-variant">Total já trabalhado</p>
          <p className="tabular-nums font-headline text-5xl font-extrabold tracking-tight text-on-background">
            {minutesToHHmm(totalMinutes)}
          </p>
          <p className="mt-2 text-sm text-on-surface-variant">
            {getDifferenceLabel(data?.differenceMinutes ?? -goalMinutes)}
          </p>
          <p className="mt-1 text-sm font-medium text-on-surface">
            Total do mês: <span className="tabular-nums">{minutesToHHmm(monthlyTotalMinutes)}</span>
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
            <span>Progresso diário</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-surface-container-high">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-primary-dim transition-all"
              style={{ width: `${Math.max(progress, 4)}%` }}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Metric icon={Activity} label="Atividades lançadas" value={String(data?.activitiesCount ?? 0)} />
          <Metric icon={TrendingUp} label="Meta do dia" value={minutesToHHmm(goalMinutes)} />
        </div>
      </CardContent>
    </Card>
  )
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Activity
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl bg-surface-container-low p-4">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-container-high text-on-surface-variant">
        <Icon className="h-4 w-4" />
      </div>
      <p className="text-sm text-on-surface-variant">{label}</p>
      <p className="tabular-nums mt-1 text-xl font-bold text-on-surface">{value}</p>
    </div>
  )
}
