import * as React from 'react'
import { ChevronDown } from 'lucide-react'

import { cn } from '../../lib/utils'

const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            'field-shell min-h-12 w-full appearance-none rounded-2xl border-0 bg-surface-container-low pr-10 text-on-surface focus:ring-4 focus:ring-primary/10 focus:outline-none',
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
      </div>
    )
  },
)
Select.displayName = 'Select'

export { Select }
