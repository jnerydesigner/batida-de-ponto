import { PageTitle } from '../components/shared/page-title'
import { HolidayFormCard } from '../features/holidays/components/holiday-form-card'
import { HolidayListTable } from '../features/holidays/components/holiday-list-table'

export function HolidaysPage() {
  return (
    <>
      <PageTitle
        title="Gerenciar feriados"
        description="Cadastre feriados nacionais, locais ou internos da empresa para influenciar o destaque visual do relatório."
      />

      <section className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <HolidayFormCard />
        </div>
        <div className="lg:col-span-8">
          <HolidayListTable />
        </div>
      </section>
    </>
  )
}
