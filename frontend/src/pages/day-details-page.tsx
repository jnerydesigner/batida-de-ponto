import { ArrowLeft, ChartNoAxesColumn, Target, TimerReset } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { DayTypeBadges } from '../components/shared/day-type-badges'
import { EmptyState } from '../components/shared/empty-state'
import { PageTitle } from '../components/shared/page-title'
import { StatusBadge } from '../components/shared/status-badge'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { useDayDetails } from '../hooks/use-time-tracking'
import { formatLongDate, minutesToHHmm } from '../lib/time'
import { getDifferenceLabel } from '../services/time-tracking'
import { DayActivitiesTable } from '../features/time-tracking/components/day-activities-table'

export function DayDetailsPage() {
  const { date = '' } = useParams()
  const { data, isLoading } = useDayDetails(date)

  if (!date) {
    return (
      <EmptyState
        title="Data inválida"
        description="Abra um dia a partir do relatório principal para ver os detalhes completos."
      />
    )
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-24 animate-pulse rounded-3xl bg-surface-container-low" />
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="h-80 animate-pulse rounded-3xl bg-surface-container-low lg:col-span-4" />
          <div className="h-80 animate-pulse rounded-3xl bg-surface-container-low lg:col-span-8" />
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <EmptyState
        title="Nenhum detalhe disponível"
        description="Esse dia ainda não possui dados para exibição."
      />
    )
  }

  return (
    <>
      <PageTitle
        title={`Detalhes de ${formatLongDate(data.date)}`}
        description={`Composição completa das atividades registradas em ${data.weekdayLabel.toLowerCase()}.`}
        actions={
          <Button asChild variant="ghost">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Voltar ao resumo
            </Link>
          </Button>
        }
      />

      <section className="mb-8 flex flex-wrap items-center gap-3">
        <StatusBadge status={data.status} />
        <DayTypeBadges
          isHoliday={data.isHoliday}
          isSaturday={data.isSaturday}
          isSunday={data.isSunday}
          isToday={data.isToday}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-12">
        <aside className="space-y-6 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Indicadores do dia</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <MetricCard icon={Target} label="Meta" value={minutesToHHmm(data.goalMinutes)} />
              <MetricCard icon={TimerReset} label="Diferença" value={getDifferenceLabel(data.differenceMinutes)} />
              <MetricCard icon={ChartNoAxesColumn} label="Total do dia" value={minutesToHHmm(data.totalMinutes)} />
              {data.holidayName ? (
                <div className="rounded-2xl bg-tertiary-container/35 p-4 text-sm text-on-tertiary-container">
                  Feriado aplicado: <strong>{data.holidayName}</strong>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </aside>

        <div className="lg:col-span-8">
          {data.activities.length ? (
            <DayActivitiesTable activities={data.activities} date={data.date} />
          ) : (
            <EmptyState
              title="Esse dia ainda não possui atividades"
              description="Volte para a home e registre um intervalo para começar a compor o total diário."
            />
          )}
        </div>
      </section>
    </>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Target
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl bg-surface-container-low p-4">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-container-high text-on-surface-variant">
        <Icon className="h-4 w-4" />
      </div>
      <p className="text-sm text-on-surface-variant">{label}</p>
      <p className="mt-1 text-lg font-bold text-on-surface">{value}</p>
    </div>
  )
}
