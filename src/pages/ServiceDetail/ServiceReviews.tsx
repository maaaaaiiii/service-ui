import type { ServiceReview } from '@/data/service'
import { StarIcon } from 'lucide-react'

interface ServiceReviewsProps {
  reviews: ServiceReview[]
  totalCount: number
  averageRating: number
}

function StarRating({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={label} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={`size-4 ${
            i < rating ? 'fill-amber-400 text-amber-400' : 'fill-none text-muted-foreground/30'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export function ServiceReviews({ reviews, totalCount, averageRating }: ServiceReviewsProps) {
  return (
    <section aria-labelledby="reviews-heading">
      <div className="flex items-center justify-between mb-[var(--space-4)]">
        <h2 id="reviews-heading" className="text-[var(--text-xl)] font-semibold">
          レビュー
        </h2>
        <div className="flex items-center gap-[var(--space-2)]">
          <StarRating rating={Math.round(averageRating)} label={`平均評価 ${averageRating} / 5`} />
          <span className="text-[var(--text-sm)] font-medium">{averageRating}</span>
          <span className="text-[var(--text-sm)] text-muted-foreground">
            ({totalCount.toLocaleString()} 件)
          </span>
        </div>
      </div>

      <ul className="flex flex-col gap-[var(--space-4)]" aria-label="ユーザーレビュー一覧">
        {reviews.map((review) => (
          <li
            key={review.id}
            className="rounded-xl border border-border bg-card p-[var(--space-5)] shadow-[var(--shadow-sm)]"
          >
            <article aria-label={`${review.author} のレビュー`}>
              <header className="flex items-start justify-between gap-[var(--space-2)] mb-[var(--space-2)]">
                <div className="flex items-center gap-[var(--space-2)]">
                  <div
                    className="flex size-9 items-center justify-center rounded-full bg-[var(--brand-light)] text-[var(--text-sm)] font-semibold text-[var(--brand)]"
                    aria-hidden="true"
                  >
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[var(--text-sm)] font-medium leading-none">{review.author}</p>
                    <time
                      dateTime={review.date}
                      className="text-[var(--text-xs)] text-muted-foreground"
                    >
                      {new Date(review.date).toLocaleDateString('ja-JP', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  </div>
                </div>
                <StarRating rating={review.rating} label={`評価 ${review.rating} / 5`} />
              </header>
              <p className="text-[var(--text-sm)] text-foreground/80 leading-[var(--leading-relaxed)]">
                {review.comment}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
