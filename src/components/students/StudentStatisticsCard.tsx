import type { Student } from "../../types/student"

import { useAcademyStore } from "../../hooks/useAcademyStore"

interface StudentStatisticsCardProps {
  student: Student
}

function StudentStatisticsCard({
  student,
}: StudentStatisticsCardProps) {
  const store = useAcademyStore()

  const attendanceRecords = store.attendance.filter(
    (record) => record.studentId === student.id
  )

  const promotionRecords = store.promotions.filter(
    (promotion) => promotion.studentId === student.id
  )

  const totalClasses = attendanceRecords.length

  const averageScore =
    attendanceRecords.length > 0
      ? attendanceRecords.reduce(
          (sum, record) => sum + record.totalScore,
          0
        ) / attendanceRecords.length
      : 0

  const totalPromotions = promotionRecords.length

  return (
    <section className="mt-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Total Classes
          </p>

          <p className="mt-2 text-3xl font-bold text-white">
            {totalClasses}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-gold)]/30 bg-[var(--color-card)] p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Average Score
          </p>

          <p className="mt-2 text-3xl font-bold text-[var(--color-gold)]">
            {averageScore.toFixed(1)}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Promotions
          </p>

          <p className="mt-2 text-3xl font-bold text-white">
            {totalPromotions}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Current Belt
          </p>

          <p className="mt-2 text-xl font-bold text-white">
            {student.belt}
          </p>
        </div>
      </div>
    </section>
  )
}

export default StudentStatisticsCard