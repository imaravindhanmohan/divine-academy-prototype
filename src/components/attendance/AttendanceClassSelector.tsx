import { branches } from "../../data/branches"
import { groups } from "../../data/groups"

interface AttendanceClassSelectorProps {
  classDate: string
  branchId: string
  groupId: string
  message: string
  isInstructor: boolean

  onClassDateChange: (value: string) => void
  onBranchChange: (value: string) => void
  onGroupChange: (value: string) => void
}

function AttendanceClassSelector({
  classDate,
  branchId,
  groupId,
  message,
  isInstructor,
  onClassDateChange,
  onBranchChange,
  onGroupChange,
}: AttendanceClassSelectorProps) {
  const branchName =
    branches.find((branch) => branch.id === branchId)?.name ??
    "Assigned Branch"

  return (
    <section className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
      <div>
        <h2 className="text-lg font-semibold text-white">
          Class Details
        </h2>

        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Select the class date, branch and group before recording
          attendance.
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {/* Date */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Class Date
          </label>

          <input
            type="date"
            value={classDate}
            onChange={(event) => onClassDateChange(event.target.value)}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
          />
        </div>

        {/* Branch */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Branch
          </label>

          {isInstructor ? (
            <div className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white">
              {branchName}
            </div>
          ) : (
            <select
              value={branchId}
              onChange={(event) => onBranchChange(event.target.value)}
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
            >
              <option value="">All Branches</option>

              {branches.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Group */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Group
          </label>

          <select
            value={groupId}
            onChange={(event) => onGroupChange(event.target.value)}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
          >
            <option value="">All Groups</option>

            {groups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {message && (
        <div className="mt-5 rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-black)] px-4 py-3 text-sm text-[var(--color-gold)]">
          {message}
        </div>
      )}
    </section>
  )
}

export default AttendanceClassSelector
