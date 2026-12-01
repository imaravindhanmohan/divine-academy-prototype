import type { Student } from "../../types/student"

interface StudentContactInfoProps {
  student: Student
}

function StudentContactInfo({
  student,
}: StudentContactInfoProps) {
  return (
    <section className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
      <h2 className="text-lg font-semibold text-white">
        Contact Information
      </h2>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Parent Name
          </p>

          <p className="mt-2 font-semibold text-white">
            {student.parentName || "Not provided"}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Phone
          </p>

          <p className="mt-2 font-semibold text-white">
            {student.phone}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Email
          </p>

          <p className="mt-2 font-semibold text-white">
            {student.email || "Not provided"}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Address
          </p>

          <p className="mt-2 font-semibold text-white">
            {student.address || "Not provided"}
          </p>
        </div>
      </div>
    </section>
  )
}

export default StudentContactInfo