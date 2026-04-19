import type { ReactNode } from 'react'

export function EmptyState({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon?: ReactNode
}) {
  return (
    <div className="surface-card flex min-h-56 flex-col items-center justify-center gap-4 px-6 py-10 text-center">
      {icon}
      <div>
        <h3 className="font-headline text-2xl font-bold text-on-surface">{title}</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-on-surface-variant">{description}</p>
      </div>
    </div>
  )
}
