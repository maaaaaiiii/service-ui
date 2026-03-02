import { forwardRef } from 'react'
import { Button as ShadButton, buttonVariants } from '@/components/ui/button'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'ghost' | 'outline' | 'link'
export type ButtonSize = 'sm' | 'md' | 'lg'

type ShadVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>
type ShadSize = NonNullable<VariantProps<typeof buttonVariants>['size']>

export interface ButtonProps extends React.ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  asChild?: boolean
}

const variantMap: Record<ButtonVariant, ShadVariant> = {
  primary: 'default',
  secondary: 'secondary',
  destructive: 'destructive',
  ghost: 'ghost',
  outline: 'outline',
  link: 'link',
}

const sizeMap: Record<ButtonSize, ShadSize> = {
  sm: 'sm',
  md: 'default',
  lg: 'lg',
}

export { buttonVariants }

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      className,
      ...props
    },
    ref,
  ) => {
    return (
      <ShadButton
        ref={ref}
        variant={variantMap[variant]}
        size={sizeMap[size]}
        disabled={disabled || loading}
        aria-busy={loading}
        className={cn(
          'gap-2',
          variant === 'primary' && 'bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-[var(--brand-foreground)]',
          className,
        )}
        {...props}
      >
        {loading ? (
          <span
            className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            aria-hidden="true"
          />
        ) : (
          leftIcon && <span className="size-4 shrink-0" aria-hidden="true">{leftIcon}</span>
        )}
        {children}
        {!loading && rightIcon && (
          <span className="size-4 shrink-0" aria-hidden="true">{rightIcon}</span>
        )}
      </ShadButton>
    )
  },
)

Button.displayName = 'Button'
