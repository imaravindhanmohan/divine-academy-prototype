import type { Student } from "../../types/student"
import { useAcademyStore } from "../../hooks/useAcademyStore"

interface StudentHistoryTabProps {
  student: Student
}

function StudentHistoryTab({
  student,
}: StudentHistoryTabProps) {
  const store = useAcademyStore()

  const studentHistory = store.history
    .filter((record) => record.studentId === student.id)
    .sort((a, b) => b.date.localeCompare(a.date))

  const getTypeLabel = (type: string): string => {
    switch (type) {
      case "joined":
        return "Academy"

      case "attendance":
        return "Attendance"

      case "score":
        return "Performance"

      case "promotion":
        return "Promotion"

      case "profile":
        return "Profile"

      default:
        return "Activity"
    }
  }

  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]">
      {/* Header */}
      <div className="border-b border-[var(--color-border)] px-6 py-6 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
          Student Activity
        </p>

        <h2 className="mt-2 text-xl font-semibold text-white">
          History & Timeline
        </h2>

        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Important activity and events recorded for {student.name}.
        </p>
      </div>

      {/* Empty State */}
      {studentHistory.length === 0 ? (
        <div className="px-6 py-16 text-center sm:px-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5">
            <span className="text-xl text-[var(--color-gold)]">
              —
            </span>
          </div>

          <p className="mt-5 text-lg font-semibold text-white">
            No history records found
          </p>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--color-muted)]">
            Student history and activity will appear here as records
            are added to the academy system.
          </p>
        </div>
      ) : (
        /* Timeline */
        <div className="px-6 py-8 sm:px-8">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute bottom-5 left-[11px] top-5 w-px bg-[var(--color-border)]" />

            <div className="space-y-8">
              {studentHistory.map((record) => (
                <div
                  key={record.id}
                  className="relative flex gap-5"
                >
                  {/* Timeline Marker */}
                  <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-card)]">
                    <div className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />
                  </div>

                  {/* Event */}
                  <div className="min-w-0 flex-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-black)]/20 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <span className="inline-flex rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--color-gold)]">
                          {getTypeLabel(record.type)}
                        </span>

                        <h3 className="mt-3 font-semibold text-white">
                          {record.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                          {record.description}
                        </p>
                      </div>

                      <time className="shrink-0 text-xs font-semibold text-[var(--color-muted)]">
                        {record.date}
                      </time>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default StudentHistoryTab