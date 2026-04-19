import { Badge } from '../ui/badge'
import { getStatusLabel } from '../../services/time-tracking'
import type { DayStatus } from '../../types/domain'

export function StatusBadge({ status }: { status: DayStatus }) {
  if (status === 'COMPLETE') {
    return <Badge variant="success">{getStatusLabel(status)}</Badge>
  }

  if (status === 'EXCEEDED') {
    return <Badge variant="info">{getStatusLabel(status)}</Badge>
  }

  return <Badge variant="warning">{getStatusLabel(status)}</Badge>
}
