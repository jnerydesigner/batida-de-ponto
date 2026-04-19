import { PageTitle } from '../components/shared/page-title'
import { ActivityFormCard } from '../features/time-tracking/components/activity-form-card'
import { DailySummaryTable } from '../features/time-tracking/components/daily-summary-table'
import { TodaySummaryCard } from '../features/time-tracking/components/today-summary-card'

export function HomePage() {
  return (
    <>
      <PageTitle
        title="Batidas por atividade"
        description="Registre intervalos de trabalho, acompanhe a meta diária e navegue do resumo consolidado para os detalhes de cada data."
      />

      <section className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ActivityFormCard />
        </div>
        <div className="lg:col-span-4">
          <TodaySummaryCard />
        </div>
      </section>

      <section className="mt-8">
        <DailySummaryTable />
      </section>
    </>
  )
}
