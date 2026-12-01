import { useUserStore } from "../../hooks/useUserStore"

interface StudentHeaderProps {
  studentName: string
  onEdit: () => void
  onBack: () => void
  onDeactivate: () => void
}

function StudentHeader({
  studentName,
  onEdit,
  onBack,
  onDeactivate,
}: StudentHeaderProps) {
  const { currentUser } = useUserStore()
  const isMaster = currentUser?.role === "master"

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
          Academy Management
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Student Details
        </h1>

        <p className="mt-3 text-sm text-[var(--color-muted)]">
          Complete information for {studentName}.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {isMaster && (
          <>
            <button
              type="button"
              onClick={onEdit}
              className="rounded-xl bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
            >
              Edit Student
            </button>

            <button
              type="button"
              onClick={onDeactivate}
              className="rounded-xl border border-red-500/40 px-5 py-3 text-sm font-semibold text-red-400 transition hover:border-red-400 hover:text-red-300"
            >
              Deactivate Student
            </button>
          </>
        )}

        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-[var(--color-border)] px-5 py-3 text-sm font-semibold text-white transition hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
        >
          Back to Students
        </button>
      </div>
    </div>
  )
}

export default StudentHeader
