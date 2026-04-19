import { ArrowRight, CalendarRange } from 'lucide-react'
import { Link } from 'react-router'

import { DayTypeBadges } from '../../../components/shared/day-type-badges'
import { EmptyState } from '../../../components/shared/empty-state'
import { StatusBadge } from '../../../components/shared/status-badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { useDailySummary } from '../../../hooks/use-time-tracking'
import { formatDate, minutesToHHmm } from '../../../lib/time'
import { cn } from '../../../lib/utils'

export function DailySummaryTable() {
  const { data, isLoading } = useDailySummary()

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Relatório diário</CardTitle>
          <CardDescription>Carregando consolidação dos dias registrados.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <div className="h-16 animate-pulse rounded-2xl bg-surface-container-low" key={index} />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!data?.length) {
    return (
      <EmptyState
        title="Nenhuma atividade lançada ainda"
        description="As atividades registradas vão aparecer aqui com o total diário consolidado."
        icon={<CalendarRange className="h-10 w-10 text-on-surface-variant" />}
      />
    )
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-4">
        <CardTitle>Relatório diário</CardTitle>
        <CardDescription>
          Consolidação dos dias lançados com destaques de hoje, finais de semana e feriados.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <div className="overflow-x-auto px-2 pb-2">
          <table className="min-w-[1340px] border-collapse text-left xl:min-w-full">
            <thead className="bg-surface-container-low text-xs uppercase tracking-[0.18em] text-on-surface-variant">
              <tr>
                <th className="px-6 py-4 font-semibold">Dia</th>
                <th className="px-6 py-4 font-semibold">Data</th>
                <th className="px-6 py-4 font-semibold">Entrada 1</th>
                <th className="px-6 py-4 font-semibold">Saída 1</th>
                <th className="px-6 py-4 font-semibold">Entrada 2</th>
                <th className="px-6 py-4 font-semibold">Saída 2</th>
                <th className="px-6 py-4 font-semibold">Horas manhã</th>
                <th className="px-6 py-4 font-semibold">Horas tarde</th>
                <th className="px-6 py-4 font-semibold">Total</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr
                  className={cn(
                    'group transition-colors',
                    index % 2 === 0 ? 'bg-transparent' : 'bg-surface-container-low/35',
                    item.isToday && 'bg-primary-fixed-dim/35',
                    item.isHoliday && 'bg-tertiary-container/20',
                    item.isSaturday && 'bg-amber-50',
                    item.isSunday && 'bg-rose-50',
                  )}
                  key={item.date}
                >
                  <td className="px-6 py-5 text-sm font-semibold text-on-surface">
                    <div className="space-y-2">
                      <span>{item.weekdayLabel}</span>
                      <DayTypeBadges
                        isHoliday={item.isHoliday}
                        isSaturday={item.isSaturday}
                        isSunday={item.isSunday}
                        isToday={item.isToday}
                      />
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <Link
                      className="inline-flex items-center gap-2 font-semibold text-primary transition hover:text-primary-dim"
                      to={`/dia/${item.date}`}
                    >
                      {formatDate(item.date)}
                      <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                    </Link>
                    {item.holidayName ? <p className="mt-2 text-xs text-on-surface-variant">{item.holidayName}</p> : null}
                  </td>
                  <td className="px-6 py-5 tabular-nums text-sm text-on-surface">{item.firstEntry ?? '—'}</td>
                  <td className="px-6 py-5 tabular-nums text-sm text-on-surface">{item.firstExit ?? '—'}</td>
                  <td className="px-6 py-5 tabular-nums text-sm text-on-surface">{item.secondEntry ?? '—'}</td>
                  <td className="px-6 py-5 tabular-nums text-sm text-on-surface">{item.secondExit ?? '—'}</td>
                  <td className="px-6 py-5 tabular-nums text-sm font-semibold text-on-surface">
                    {minutesToHHmm(item.morningMinutes)}
                  </td>
                  <td className="px-6 py-5 tabular-nums text-sm font-semibold text-on-surface">
                    {minutesToHHmm(item.afternoonMinutes)}
                  </td>
                  <td className="px-6 py-5 tabular-nums text-base font-bold text-on-background">
                    {minutesToHHmm(item.totalMinutes)}
                  </td>
                  <td className="px-6 py-5">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
