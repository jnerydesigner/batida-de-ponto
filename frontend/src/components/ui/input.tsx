import * as React from 'react'

import { cn } from '../../lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        className={cn(
          'field-shell min-h-12 rounded-2xl border-0 bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/70 focus:ring-4 focus:ring-primary/10 focus:outline-none',
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'

export { Input }
