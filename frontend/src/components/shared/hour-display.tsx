import { minutesToHHmm } from '../../lib/time'
import { cn } from '../../lib/utils'

export function HourDisplay({
  minutes,
  className,
}: {
  minutes: number
  className?: string
}) {
  return <span className={cn('tabular-nums', className)}>{minutesToHHmm(minutes)}</span>
}
