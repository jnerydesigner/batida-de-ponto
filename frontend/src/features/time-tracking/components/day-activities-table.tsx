import { ActivityPeriodBadge } from '../../../components/shared/activity-period-badge'
import { PencilLine, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '../../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { useDeleteActivity } from '../../../hooks/use-time-tracking'
import { minutesToHHmm } from '../../../lib/time'
import type { Activity } from '../../../types/domain'
import { EditActivityDialog } from './edit-activity-dialog'

export function DayActivitiesTable({
  activities,
  date,
}: {
  activities: Activity[]
  date: string
}) {
  const deleteActivity = useDeleteActivity(date)

  async function handleDelete(id: string) {
    const confirmed = window.confirm('Deseja excluir essa atividade?')
    if (!confirmed) return

    try {
      await deleteActivity.mutateAsync(id)
      toast.success('Atividade removida com sucesso.')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Não foi possível excluir a atividade.')
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Atividades do dia</CardTitle>
        <span className="text-sm text-on-surface-variant">{activities.length} lançamentos</span>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead className="bg-surface-container-low text-left text-xs uppercase tracking-[0.18em] text-on-surface-variant">
              <tr>
                <th className="px-6 py-4 font-semibold">Início</th>
                <th className="px-6 py-4 font-semibold">Fim</th>
                <th className="px-6 py-4 font-semibold">Duração</th>
                <th className="px-6 py-4 font-semibold">Período</th>
                <th className="px-6 py-4 font-semibold">Descrição</th>
                <th className="px-6 py-4 text-right font-semibold">Ações</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((activity, index) => (
                <tr
                  className={index % 2 === 0 ? 'bg-transparent' : 'bg-surface-container-low/35'}
                  key={activity.id}
                >
                  <td className="px-6 py-5 tabular-nums font-medium text-on-surface">{activity.startTime}</td>
                  <td className="px-6 py-5 tabular-nums font-medium text-on-surface">{activity.endTime}</td>
                  <td className="px-6 py-5">
                    <span className="rounded-xl bg-primary-container px-3 py-1 text-xs font-bold text-on-primary-container tabular-nums">
                      {minutesToHHmm(activity.durationMinutes)}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <ActivityPeriodBadge period={activity.period} />
                  </td>
                  <td className="px-6 py-5 text-sm leading-6 text-on-surface-variant">{activity.description}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-end gap-2">
                      <EditActivityDialog
                        activity={activity}
                        trigger={
                          <Button size="icon" type="button" variant="ghost">
                            <PencilLine className="h-4 w-4" />
                          </Button>
                        }
                      />
                      <Button onClick={() => handleDelete(activity.id)} size="icon" type="button" variant="ghost">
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
