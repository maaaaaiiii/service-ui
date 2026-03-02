import { forwardRef } from 'react'
import {
  Card as ShadCard,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

export interface CardProps extends React.ComponentProps<typeof ShadCard> {
  /** Accessible heading for the card */
  title?: string
  description?: string
  footer?: React.ReactNode
  /** Makes the whole card feel interactive (hover/focus styles) */
  interactive?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ title, description, footer, interactive = false, children, className, ...props }, ref) => {
    return (
      <ShadCard
        ref={ref}
        className={cn(
          'shadow-[var(--shadow-sm)]',
          interactive &&
            'cursor-pointer transition-shadow duration-200 hover:shadow-[var(--shadow-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          className,
        )}
        tabIndex={interactive ? 0 : undefined}
        role={interactive ? 'button' : undefined}
        {...props}
      >
        {(title || description) && (
          <CardHeader>
            {title && <CardTitle>{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
        )}
        {children && <CardContent>{children}</CardContent>}
        {footer && <CardFooter>{footer}</CardFooter>}
      </ShadCard>
    )
  },
)

Card.displayName = 'Card'

export { CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
