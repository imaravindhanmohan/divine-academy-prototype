import type { Attendance } from "../../types/attendance"

interface AttendanceDateRecordsProps {
  classDate: string
  records: Attendance[]
  getStudentName: (studentId: string) => string
}

function AttendanceDateRecords({
  classDate,
  records,
  getStudentName,
}: AttendanceDateRecordsProps) {
  if (!classDate || records.length === 0) {
    return null
  }

  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]">
      <div className="border-b border-[var(--color-border)] px-6 py-5">
        <h2 className="text-lg font-semibold text-white">
          Records for {classDate}
        </h2>

        <p className="mt-1 text-sm text-[var(--color-muted)]">
          {records.length} attendance record
          {records.length === 1 ? "" : "s"} saved for this class date.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-[var(--color-border)]">
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Student
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Status
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Attendance
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Technique
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Discipline
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Effort
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Fitness
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                Total
              </th>
            </tr>
          </thead>

          <tbody>
            {records.map((record) => {
              const isPresent = record.attendanceScore > 0
              const isAbsent =
                record.attendanceScore === 0

              return (
                <tr
                  key={record.id}
                  className="border-b border-[var(--color-border)] last:border-0"
                >
                  <td className="px-5 py-5">
                    <p className="font-semibold text-white">
                      {getStudentName(record.studentId)}
                    </p>

                    <p className="mt-1 text-xs text-[var(--color-muted)]">
                      {record.id}
                    </p>
                  </td>

                  <td className="px-5 py-5">
                    <span
                      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] ${
                        isPresent
                          ? "text-[var(--color-gold)]"
                          : isAbsent
                            ? "text-red-400"
                            : "text-[var(--color-muted)]"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isPresent
                            ? "bg-[var(--color-gold)]"
                            : isAbsent
                              ? "bg-red-400"
                              : "bg-[var(--color-muted)]"
                        }`}
                      />

                      {isPresent
                        ? "Present"
                        : isAbsent
                          ? "Absent"
                          : "Not Recorded"}
                    </span>
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.attendanceScore}/5
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.techniqueScore}/2
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.disciplineScore}/1
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.effortScore}/1
                  </td>

                  <td className="px-5 py-5 text-sm text-white">
                    {record.fitnessScore}/1
                  </td>

                  <td className="px-5 py-5">
                    <span className="inline-flex rounded-full border border-[var(--color-gold)]/30 px-3 py-1 text-xs font-semibold text-[var(--color-gold)]">
                      {record.totalScore}/10
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default AttendanceDateRecords