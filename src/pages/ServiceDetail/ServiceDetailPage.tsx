import { mockService } from '@/data/service'
import { ServiceHero } from './ServiceHero'
import { ServicePlans } from './ServicePlans'
import { ServiceReviews } from './ServiceReviews'
import { ContactForm } from './ContactForm'
import { Separator } from '@/components/ui/separator'

export function ServiceDetailPage() {
  const service = mockService

  return (
    <div className="min-h-screen bg-background">
      {/* Skip navigation for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:ring-2 focus:ring-ring"
      >
        メインコンテンツへスキップ
      </a>

      {/* Top nav bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-[var(--space-4)]">
          <span className="font-bold text-[var(--brand)]" aria-label="サービスマーケットプレイス">
            ServiceHub
          </span>
          <nav aria-label="ページ内ナビゲーション">
            <ol className="flex items-center gap-[var(--space-1)] text-[var(--text-sm)] text-muted-foreground">
              <li>
                <a href="/" className="hover:text-foreground focus:outline-none focus-visible:underline">
                  ホーム
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href="/services" className="hover:text-foreground focus:outline-none focus-visible:underline">
                  サービス一覧
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground font-medium">
                {service.name}
              </li>
            </ol>
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-5xl px-[var(--space-4)] py-[var(--space-8)]">
        <div className="flex flex-col gap-[var(--space-10)]">
          {/* Hero Section */}
          <ServiceHero service={service} />

          <Separator />

          {/* Description */}
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="mb-[var(--space-3)] text-[var(--text-xl)] font-semibold"
            >
              サービス概要
            </h2>
            <p className="text-[var(--text-base)] text-foreground/80 leading-[var(--leading-relaxed)] max-w-3xl">
              {service.description}
            </p>
          </section>

          <Separator />

          {/* Plans Section */}
          <ServicePlans plans={service.plans} />

          <Separator />

          {/* Reviews Section */}
          <ServiceReviews
            reviews={service.reviews}
            totalCount={service.reviewCount}
            averageRating={service.rating}
          />

          <Separator />

          {/* Contact Form */}
          <ContactForm />
        </div>
      </main>

      <footer className="border-t border-border mt-[var(--space-16)]">
        <div className="mx-auto max-w-5xl px-[var(--space-4)] py-[var(--space-8)]">
          <p className="text-center text-[var(--text-sm)] text-muted-foreground">
            © 2026 ServiceHub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
