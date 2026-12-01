interface PromotionHeaderProps {
  totalPromotions: number
}

function PromotionHeader({
  totalPromotions,
}: PromotionHeaderProps) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
          Academy Management
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Promotions
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
          Manage student belt promotions and grading history.
        </p>
      </div>

      <div className="rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-card)] px-5 py-4">
        <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">
          Total Promotions
        </p>

        <p className="mt-1 text-2xl font-bold text-[var(--color-gold)]">
          {totalPromotions}
        </p>
      </div>
    </div>
  )
}

export default PromotionHeader