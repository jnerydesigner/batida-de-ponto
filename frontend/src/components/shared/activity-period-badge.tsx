import type { ActivityPeriod } from '../../types/domain'
import { Badge } from '../ui/badge'

export function ActivityPeriodBadge({ period }: { period?: ActivityPeriod }) {
  if (period === 'afternoon') {
    return <Badge variant="info">Tarde</Badge>
  }

  return <Badge variant="warning">Manhã</Badge>
}
