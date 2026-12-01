import type { Student } from "../../types/student"
import type { Branch } from "../../types/branch"

interface InstructorPromotionFormProps {
  students: Student[]
  branches: Branch[]
  selectedStudentId: string
  selectedBranchId: string
  onStudentChange: (value: string) => void
  onBranchChange: (value: string) => void
  onPromote: () => void
}

function InstructorPromotionForm({
  students,
  branches,
  selectedStudentId,
  selectedBranchId,
  onStudentChange,
  onBranchChange,
  onPromote,
}: InstructorPromotionFormProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
      <h2 className="text-xl font-semibold text-white">
        Promote Student to Instructor
      </h2>

      <p className="mt-2 text-sm text-[var(--color-muted)]">
        Promote an existing student while keeping their student record active.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-[var(--color-muted)]">
            Student
          </label>

          <select
            value={selectedStudentId}
            onChange={(event) =>
              onStudentChange(event.target.value)
            }
            className="w-full rounded-lg border border-[var(--color-border)] bg-black px-4 py-3 text-white"
          >
            <option value="">Select Student</option>

            {students.map((student) => (
              <option
                key={student.id}
                value={student.id}
              >
                {student.studentCode} - {student.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-[var(--color-muted)]">
            Branch
          </label>

          <select
            value={selectedBranchId}
            onChange={(event) =>
              onBranchChange(event.target.value)
            }
            className="w-full rounded-lg border border-[var(--color-border)] bg-black px-4 py-3 text-white"
          >
            <option value="">Select Branch</option>

            {branches.map((branch) => (
              <option
                key={branch.id}
                value={branch.id}
              >
                {branch.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={onPromote}
        className="mt-6 rounded-lg bg-[var(--color-gold)] px-5 py-3 font-semibold text-black transition hover:opacity-90"
      >
        Promote to Instructor
      </button>
    </section>
  )
}

export default InstructorPromotionForm
