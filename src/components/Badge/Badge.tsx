import { Badge as ShadBadge, badgeVariants } from '@/components/ui/badge'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export type BadgeStatus = 'default' | 'success' | 'warning' | 'error' | 'info' | 'secondary'

type ShadBadgeVariant = NonNullable<VariantProps<typeof badgeVariants>['variant']>

export interface BadgeProps extends React.ComponentPropsWithoutRef<'span'> {
  status?: BadgeStatus
  asChild?: boolean
}

const statusVariant: Record<BadgeStatus, ShadBadgeVariant> = {
  default: 'default',
  success: 'outline',
  warning: 'outline',
  error: 'outline',
  info: 'outline',
  secondary: 'secondary',
}

const statusClasses: Record<BadgeStatus, string> = {
  default: '',
  success: 'bg-[var(--success-light)] text-[oklch(0.35_0.15_145)] border-[var(--success)]',
  warning: 'bg-[var(--warning-light)] text-[oklch(0.4_0.18_75)] border-[var(--warning)]',
  error: 'bg-destructive/10 text-destructive border-destructive',
  info: 'bg-[var(--info-light)] text-[oklch(0.35_0.15_220)] border-[var(--info)]',
  secondary: '',
}

export function Badge({ status = 'default', className, ...props }: BadgeProps) {
  return (
    <ShadBadge
      variant={statusVariant[status]}
      className={cn(statusClasses[status], className)}
      {...props}
    />
  )
}
