import type { Service } from '@/data/service'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { Separator } from '@/components/ui/separator'
import { StarIcon, ExternalLinkIcon } from 'lucide-react'

interface ServiceHeroProps {
  service: Service
}

const statusLabel: Record<Service['status'], string> = {
  active: '稼働中',
  inactive: '停止中',
  maintenance: 'メンテナンス中',
}

const statusBadge: Record<Service['status'], 'success' | 'error' | 'warning'> = {
  active: 'success',
  inactive: 'error',
  maintenance: 'warning',
}

export function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section aria-labelledby="service-name-heading">
      {/* Cover image area */}
      <div
        className="h-40 w-full rounded-xl bg-gradient-to-r from-[var(--brand-light)] to-[oklch(0.9_0.08_280)] md:h-56"
        role="img"
        aria-label={`${service.name} のカバー画像`}
      />

      <div className="mt-4 flex flex-col gap-[var(--space-4)] sm:flex-row sm:items-start sm:gap-[var(--space-6)]">
        {/* Logo */}
        <div
          className="flex size-20 shrink-0 items-center justify-center rounded-2xl border-4 border-background bg-[var(--brand)] text-3xl font-bold text-[var(--brand-foreground)] shadow-[var(--shadow-md)] -mt-10 ml-4"
          aria-hidden="true"
        >
          {service.name.charAt(0)}
        </div>

        <div className="flex flex-1 flex-col gap-[var(--space-2)] min-w-0">
          <div className="flex flex-wrap items-center gap-[var(--space-2)]">
            <h1
              id="service-name-heading"
              className="text-[var(--text-2xl)] font-bold leading-[var(--leading-tight)] text-foreground"
            >
              {service.name}
            </h1>
            <Badge status={statusBadge[service.status]}>
              {statusLabel[service.status]}
            </Badge>
          </div>

          <p className="text-[var(--text-base)] text-muted-foreground">{service.tagline}</p>

          <div className="flex flex-wrap items-center gap-[var(--space-3)]">
            {/* Star rating */}
            <div className="flex items-center gap-1" aria-label={`評価 ${service.rating} / 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon
                  key={i}
                  className={`size-4 ${
                    i < Math.floor(service.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-none text-muted-foreground/40'
                  }`}
                  aria-hidden="true"
                />
              ))}
              <span className="ml-1 text-[var(--text-sm)] font-medium">{service.rating}</span>
              <span className="text-[var(--text-sm)] text-muted-foreground">
                ({service.reviewCount.toLocaleString()} 件)
              </span>
            </div>

            <Separator orientation="vertical" className="h-4" />

            <span className="text-[var(--text-sm)] text-muted-foreground">{service.category}</span>
          </div>

          <div className="flex flex-wrap gap-[var(--space-2)] pt-1">
            {service.tags.map((tag) => (
              <Badge key={tag} status="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex shrink-0 flex-col gap-[var(--space-2)] sm:items-end">
          <Button
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
            aria-label={`${service.name} を今すぐ始める`}
          >
            今すぐ始める
          </Button>
          <Button
            variant="outline"
            size="md"
            rightIcon={<ExternalLinkIcon className="size-3.5" />}
            className="w-full sm:w-auto"
            onClick={() => window.open(service.websiteUrl, '_blank', 'noopener,noreferrer')}
            aria-label={`${service.name} の公式サイトを開く（新しいタブ）`}
          >
            公式サイト
          </Button>
        </div>
      </div>
    </section>
  )
}
