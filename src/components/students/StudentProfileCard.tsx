import type { Student } from "../../types/student"

interface StudentProfileCardProps {
  student: Student
}

function StudentProfileCard({
  student,
}: StudentProfileCardProps) {
  return (
    <section className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-black)]">
          <span className="text-3xl font-bold text-[var(--color-gold)]">
            {student.name.charAt(0).toUpperCase()}
          </span>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            {student.name}
          </h2>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Student ID: {student.studentCode}
          </p>

          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-gold)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />
            {student.isActive ? "Active" : "Inactive"}
          </span>
        </div>
      </div>
    </section>
  )
}

export default StudentProfileCard