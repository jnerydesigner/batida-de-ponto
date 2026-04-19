import type { ReactNode } from 'react'

export function PageTitle({
  title,
  description,
  actions,
}: {
  title: string
  description?: string
  actions?: ReactNode
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-background md:text-5xl">
          {title}
        </h1>
        {description ? <p className="mt-3 text-base leading-7 text-on-surface-variant">{description}</p> : null}
      </div>
      {actions}
    </div>
  )
}
