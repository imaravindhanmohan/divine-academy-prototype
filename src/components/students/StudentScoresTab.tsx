import type { Student } from "../../types/student"
import { useAcademyStore } from "../../hooks/useAcademyStore"

interface StudentScoresTabProps {
  student: Student
}

function StudentScoresTab({
  student,
}: StudentScoresTabProps) {
  const store = useAcademyStore()

  const studentRecords = store.attendance.filter(
    (record) => record.studentId === student.id
  )

  const totalScore = studentRecords.reduce(
    (sum, record) => sum + record.totalScore,
    0
  )

  const averageScore =
    studentRecords.length > 0
      ? totalScore / studentRecords.length
      : 0

  return (
    <section className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Performance Scores
          </h2>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Scoring history for {student.name}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-5 py-4">
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
              Records
            </p>

            <p className="mt-1 text-xl font-bold text-white">
              {studentRecords.length}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-black)] px-5 py-4">
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
              Average
            </p>

            <p className="mt-1 text-xl font-bold text-[var(--color-gold)]">
              {averageScore.toFixed(1)}/10
            </p>
          </div>
        </div>
      </div>
      

      {studentRecords.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[var(--color-border)] px-6 py-12 text-center">
          <p className="font-semibold text-white">
            No score records found
          </p>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Performance scores for this student will appear here
            once attendance records are added.
          </p>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Date
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Attendance
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Technique
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Discipline
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Effort
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Fitness
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Total
                </th>
              </tr>
            </thead>

            <tbody>
              {studentRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-[var(--color-border)] last:border-0"
                >
                  <td className="px-5 py-5 text-sm text-[var(--color-muted)]">
                    {record.classDate}
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.attendanceScore}
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.techniqueScore}
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.disciplineScore}
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.effortScore}
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.fitnessScore}
                  </td>

                  <td className="px-5 py-5">
                    <span className="inline-flex rounded-full border border-[var(--color-gold)]/30 px-3 py-1 text-xs font-semibold text-[var(--color-gold)]">
                      {record.totalScore}/10
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default StudentScoresTab