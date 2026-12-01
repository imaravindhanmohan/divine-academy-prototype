import { useAcademyStore } from "../../hooks/useAcademyStore"

interface StudentPromotionsTabProps {
  studentId: string
}

function StudentPromotionsTab({
  studentId,
}: StudentPromotionsTabProps) {
  const store = useAcademyStore()

  const studentPromotions = store.promotions
    .filter((promotion) => promotion.studentId === studentId)
    .sort((a, b) =>
      b.promotionDate.localeCompare(a.promotionDate)
    )

  return (
    <section className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]">
      {/* Header */}
      <div className="border-b border-[var(--color-border)] px-6 py-5 sm:px-8">
        <h2 className="text-lg font-semibold text-white">
          Promotion History
        </h2>

        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Belt promotions and grading history for this student.
        </p>
      </div>

      {/* Empty State */}
      {studentPromotions.length === 0 ? (
        <div className="px-6 py-16 text-center sm:px-8">
          <p className="text-lg font-semibold text-white">
            No promotions recorded
          </p>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Promotion history will appear here when a student is promoted.
          </p>
        </div>
      ) : (
        /* Promotion Records */
        <div className="divide-y divide-[var(--color-border)]">
          {studentPromotions.map((promotion) => (
            <div
              key={promotion.id}
              className="px-6 py-6 sm:px-8"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                {/* Belt Change */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)]">
                    Belt Promotion
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="inline-flex rounded-full border border-[var(--color-border)] px-3 py-1.5 text-sm font-semibold text-white">
                      {promotion.previousBelt}
                    </span>

                    <span className="text-[var(--color-gold)]">
                      →
                    </span>

                    <span className="inline-flex rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/5 px-3 py-1.5 text-sm font-semibold text-[var(--color-gold)]">
                      {promotion.newBelt}
                    </span>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Promotion Date
                  </p>

                  <p className="mt-2 font-semibold text-white">
                    {promotion.promotionDate}
                  </p>
                </div>
              </div>

              {/* Remarks */}
              {promotion.remarks && (
                <div className="mt-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-black)]/30 px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Remarks
                  </p>

                  <p className="mt-2 text-sm leading-6 text-white">
                    {promotion.remarks}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default StudentPromotionsTab