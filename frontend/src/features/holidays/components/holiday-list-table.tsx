import { CalendarX2, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

import { EmptyState } from '../../../components/shared/empty-state'
import { Badge } from '../../../components/ui/badge'
import { Button } from '../../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { useDeleteHoliday, useHolidays } from '../../../hooks/use-time-tracking'
import { formatDate } from '../../../lib/time'
import { getHolidayTypeLabel } from '../../../services/holidays'
import type { Holiday } from '../../../types/domain'

export function HolidayListTable() {
  const { data, isLoading } = useHolidays()
  const deleteHoliday = useDeleteHoliday()

  async function handleDelete(holiday: Holiday) {
    const confirmed = window.confirm(`Deseja excluir o feriado "${holiday.name}"?`)
    if (!confirmed) return

    try {
      await deleteHoliday.mutateAsync({ id: holiday.id, date: holiday.date })
      toast.success('Feriado removido com sucesso.')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Não foi possível excluir o feriado.')
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Feriados cadastrados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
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
        title="Nenhum feriado cadastrado"
        description="Cadastre datas nacionais, locais ou internas da empresa para que elas apareçam na home."
        icon={<CalendarX2 className="h-10 w-10 text-on-surface-variant" />}
      />
    )
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between gap-4">
        <CardTitle>Feriados cadastrados</CardTitle>
        <Badge>{data.length} ativos</Badge>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead className="bg-surface-container-low text-left text-xs uppercase tracking-[0.18em] text-on-surface-variant">
              <tr>
                <th className="px-6 py-4 font-semibold">Nome</th>
                <th className="px-6 py-4 font-semibold">Data</th>
                <th className="px-6 py-4 font-semibold">Tipo</th>
                <th className="px-6 py-4 font-semibold">Observação</th>
                <th className="px-6 py-4 text-right font-semibold">Ações</th>
              </tr>
            </thead>
            <tbody>
              {data.map((holiday, index) => (
                <tr
                  className={index % 2 === 0 ? 'bg-transparent transition-colors hover:bg-surface-container-low/40' : 'bg-surface-container-low/35 transition-colors hover:bg-surface-container-low/60'}
                  key={holiday.id}
                >
                  <td className="px-6 py-5 font-semibold text-on-surface">{holiday.name}</td>
                  <td className="px-6 py-5 tabular-nums text-on-surface-variant">{formatDate(holiday.date)}</td>
                  <td className="px-6 py-5">
                    <HolidayTypeBadge type={holiday.type} />
                  </td>
                  <td className="px-6 py-5 text-sm text-on-surface-variant">
                    {holiday.description || 'Sem observação'}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex justify-end">
                      <Button onClick={() => handleDelete(holiday)} size="icon" type="button" variant="ghost">
                        <Trash2 className="h-4 w-4 text-error" />
                      </Button>
                    </div>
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

function HolidayTypeBadge({ type }: { type: Holiday['type'] }) {
  if (type === 'company') {
    return <Badge variant="info">{getHolidayTypeLabel(type)}</Badge>
  }
  if (type === 'local') {
    return <Badge variant="neutral">{getHolidayTypeLabel(type)}</Badge>
  }
  return <Badge variant="success">{getHolidayTypeLabel(type)}</Badge>
}
