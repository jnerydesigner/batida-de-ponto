import { useEffect, useState } from 'react'
import { CalendarDays, Clock3 } from 'lucide-react'
import { NavLink } from 'react-router'

import { useTodaySummary } from '../../hooks/use-time-tracking'
import { formatCurrentTime, formatLongDate, getTodayIsoDate, minutesToHHmm } from '../../lib/time'
import { cn } from '../../lib/utils'
import { buttonVariants } from '../ui/button'

export function AppHeader() {
  const { data: today } = useTodaySummary()
  const [currentTime, setCurrentTime] = useState(() => formatCurrentTime(new Date()))

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTime(formatCurrentTime(new Date()))
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 glass-panel">
      <div className="page-shell min-h-0 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-6">
            <div>
              <p className="font-headline text-2xl font-extrabold tracking-tight text-on-background">
                BatidaDePonto
              </p>
              <p className="text-sm text-on-surface-variant">Painel operacional de batidas por atividade</p>
            </div>
            <nav className="hidden items-center gap-2 md:flex">
              <NavItem to="/">Início</NavItem>
              <NavItem to="/feriados">Feriados</NavItem>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-low px-4 py-2 text-sm text-on-surface-variant">
              <CalendarDays className="h-4 w-4" />
              <span>{formatLongDate(getTodayIsoDate())}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary-container tabular-nums">
              <Clock3 className="h-4 w-4" />
              <span>Hoje: {minutesToHHmm(today?.totalMinutes ?? 0)}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-high px-4 py-2 text-sm font-semibold text-on-surface tabular-nums">
              <Clock3 className="h-4 w-4" />
              <span>{currentTime}</span>
            </div>
          </div>
        </div>

        <nav className="mt-3 flex items-center gap-2 md:hidden">
          <NavItem to="/">Início</NavItem>
          <NavItem to="/feriados">Feriados</NavItem>
        </nav>
      </div>
    </header>
  )
}

function NavItem({ to, children }: { to: string; children: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          buttonVariants({ variant: isActive ? 'secondary' : 'ghost', size: 'sm' }),
          isActive && 'bg-surface-container-high text-on-surface',
        )
      }
    >
      {children}
    </NavLink>
  )
}
