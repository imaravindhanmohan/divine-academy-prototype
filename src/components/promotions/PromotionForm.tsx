import { belts } from "../../data/belts"
import type { Student } from "../../types/student"

interface PromotionFormProps {
  students: Student[]
  selectedStudentId: string
  selectedBelt: string
  onStudentChange: (value: string) => void
  onBeltChange: (value: string) => void
  onPromote: () => void
}

function PromotionForm({
  students,
  selectedStudentId,
  selectedBelt,
  onStudentChange,
  onBeltChange,
  onPromote,
}: PromotionFormProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
      <h2 className="text-xl font-semibold text-white">
        Promote Student
      </h2>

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
            New Belt
          </label>

          <select
            value={selectedBelt}
            onChange={(event) =>
              onBeltChange(event.target.value)
            }
            className="w-full rounded-lg border border-[var(--color-border)] bg-black px-4 py-3 text-white"
          >
            <option value="">Select Belt</option>

            {belts.map((belt) => (
              <option
                key={belt.id}
                value={belt.name}
              >
                {belt.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={onPromote}
        className="mt-6 rounded-lg bg-[var(--color-gold)] px-5 py-3 font-semibold text-black"
      >
        Promote Student
      </button>
    </section>
  )
}

export default PromotionForm