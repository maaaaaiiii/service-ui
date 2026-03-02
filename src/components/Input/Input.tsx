import { forwardRef, useId } from 'react'
import { Input as ShadInput } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

export interface InputProps extends React.ComponentProps<typeof ShadInput> {
  label?: string
  error?: string
  hint?: string
  required?: boolean
  leftAddon?: React.ReactNode
  rightAddon?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      required,
      leftAddon,
      rightAddon,
      id: idProp,
      className,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const autoId = useId()
    const id = idProp ?? autoId
    const errorId = `${id}-error`
    const hintId = `${id}-hint`

    const describedBy = [
      ariaDescribedBy,
      hint ? hintId : undefined,
      error ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(' ') || undefined

    return (
      <div className="flex flex-col gap-[var(--space-1)]">
        {label && (
          <Label htmlFor={id} className={cn(required && "after:content-['*'] after:ml-0.5 after:text-destructive")}>
            {label}
          </Label>
        )}
        <div className="relative flex items-center">
          {leftAddon && (
            <span className="pointer-events-none absolute left-3 text-muted-foreground" aria-hidden="true">
              {leftAddon}
            </span>
          )}
          <ShadInput
            ref={ref}
            id={id}
            required={required}
            aria-required={required}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className={cn(
              leftAddon && 'pl-9',
              rightAddon && 'pr-9',
              error && 'border-destructive focus-visible:ring-destructive/30',
              className,
            )}
            {...props}
          />
          {rightAddon && (
            <span className="pointer-events-none absolute right-3 text-muted-foreground" aria-hidden="true">
              {rightAddon}
            </span>
          )}
        </div>
        {hint && !error && (
          <p id={hintId} className="text-[var(--text-xs)] text-muted-foreground">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} role="alert" className="text-[var(--text-xs)] text-destructive">
            {error}
          </p>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'
