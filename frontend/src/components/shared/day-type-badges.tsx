import { Badge } from '../ui/badge'

export function DayTypeBadges({
  isToday,
  isSaturday,
  isSunday,
  isHoliday,
}: {
  isToday: boolean
  isSaturday: boolean
  isSunday: boolean
  isHoliday: boolean
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {isToday ? <Badge variant="default">Hoje</Badge> : null}
      {isSaturday ? <Badge variant="warning">Sábado</Badge> : null}
      {isSunday ? <Badge variant="danger">Domingo</Badge> : null}
      {isHoliday ? <Badge variant="info">Feriado</Badge> : null}
    </div>
  )
}
