import type { Student } from "../../types/student"

interface StudentAcademyInfoProps {
  student: Student
  branchName: string
  groupName: string
}

function StudentAcademyInfo({
  student,
  branchName,
  groupName,
}: StudentAcademyInfoProps) {
  return (
    <section className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
      <h2 className="text-lg font-semibold text-white">
        Academy Information
      </h2>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Student ID
          </p>

          <p className="mt-2 font-semibold text-white">
            {student.studentCode}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Branch
          </p>

          <p className="mt-2 font-semibold text-white">
            {branchName}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Group
          </p>

          <p className="mt-2 font-semibold text-white">
            {groupName}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Belt
          </p>

          <p className="mt-2 font-semibold text-[var(--color-gold)]">
            {student.belt}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Date of Birth
          </p>

          <p className="mt-2 font-semibold text-white">
            {student.dateOfBirth}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Joined Date
          </p>

          <p className="mt-2 font-semibold text-white">
            {student.joinedDate}
          </p>
        </div>
      </div>
    </section>
  )
}

export default StudentAcademyInfo