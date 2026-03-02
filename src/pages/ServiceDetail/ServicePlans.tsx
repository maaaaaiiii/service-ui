import type { ServicePlan } from '@/data/service'
import { CardContent, CardHeader, CardTitle, CardFooter } from '@/components/Card'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { CheckIcon } from 'lucide-react'

interface ServicePlansProps {
  plans: ServicePlan[]
}

const tierLabels: Record<ServicePlan['tier'], string> = {
  free: 'Free',
  starter: 'Starter',
  pro: 'Pro',
  enterprise: 'Enterprise',
}

function PriceDisplay({ plan }: { plan: ServicePlan }) {
  if (plan.tier === 'enterprise') {
    return (
      <div className="flex items-baseline gap-1">
        <span className="text-[var(--text-2xl)] font-bold">お問い合わせ</span>
      </div>
    )
  }
  if (plan.price === 0) {
    return (
      <div className="flex items-baseline gap-1">
        <span className="text-[var(--text-3xl)] font-bold">¥0</span>
        <span className="text-[var(--text-sm)] text-muted-foreground">/月</span>
      </div>
    )
  }
  return (
    <div className="flex items-baseline gap-1">
      <span className="text-[var(--text-3xl)] font-bold">
        ¥{plan.price.toLocaleString()}
      </span>
      <span className="text-[var(--text-sm)] text-muted-foreground">/月</span>
    </div>
  )
}

export function ServicePlans({ plans }: ServicePlansProps) {
  return (
    <section aria-labelledby="plans-heading">
      <h2
        id="plans-heading"
        className="mb-[var(--space-4)] text-[var(--text-xl)] font-semibold"
      >
        料金プラン
      </h2>
      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={`relative flex flex-col rounded-xl border bg-card p-[var(--space-6)] shadow-[var(--shadow-sm)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)] ${
              plan.recommended
                ? 'border-[var(--brand)] ring-2 ring-[var(--brand)] ring-offset-2'
                : 'border-border'
            }`}
            aria-label={`${tierLabels[plan.tier]} プラン`}
          >
            {plan.recommended && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge
                  className="bg-[var(--brand)] text-[var(--brand-foreground)] border-0 px-3"
                >
                  おすすめ
                </Badge>
              </div>
            )}
            <CardHeader className="p-0 mb-[var(--space-4)]">
              <CardTitle className="text-[var(--text-lg)]">{tierLabels[plan.tier]}</CardTitle>
              <PriceDisplay plan={plan} />
            </CardHeader>

            <CardContent className="p-0 flex-1">
              <ul className="flex flex-col gap-[var(--space-2)]" aria-label={`${tierLabels[plan.tier]} プランの機能`}>
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-[var(--space-2)]">
                    <CheckIcon
                      className="mt-0.5 size-4 shrink-0 text-[var(--success)]"
                      aria-hidden="true"
                    />
                    <span className="text-[var(--text-sm)]">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="p-0 mt-[var(--space-6)]">
              <Button
                variant={plan.recommended ? 'primary' : 'outline'}
                size="md"
                className="w-full"
                aria-label={`${tierLabels[plan.tier]} プランを選択`}
              >
                {plan.tier === 'enterprise' ? '問い合わせる' : '選択する'}
              </Button>
            </CardFooter>
          </article>
        ))}
      </div>
    </section>
  )
}
