import type { Student } from "../../types/student"

import { useAcademyStore } from "../../hooks/useAcademyStore"

interface StudentAttendanceTabProps {
  student: Student
}

function StudentAttendanceTab({
  student,
}: StudentAttendanceTabProps) {
  const store = useAcademyStore()

  const studentRecords = store.attendance.filter(
    (record) => record.studentId === student.id
  )

  const presentCount = studentRecords.filter(
    (record) => record.attendanceScore > 0
  ).length

  const attendancePercentage =
    studentRecords.length > 0
      ? (presentCount / studentRecords.length) * 100
      : 0

  return (
    <section className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Attendance History
          </h2>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Attendance records for {student.name}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] px-5 py-4">
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
              Classes
            </p>

            <p className="mt-1 text-xl font-bold text-white">
              {studentRecords.length}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-black)] px-5 py-4">
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
              Attendance
            </p>

            <p className="mt-1 text-xl font-bold text-[var(--color-gold)]">
              {attendancePercentage.toFixed(0)}%
            </p>
          </div>
        </div>
      </div>

      {studentRecords.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[var(--color-border)] px-6 py-12 text-center">
          <p className="font-semibold text-white">
            No attendance records found
          </p>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Attendance records for this student will appear here
            once classes are recorded.
          </p>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Date
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Attendance Score
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Status
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Remarks
                </th>
              </tr>
            </thead>

            <tbody>
              {studentRecords.map((record) => {
                const isPresent = record.attendanceScore > 0

                return (
                  <tr
                    key={record.id}
                    className="border-b border-[var(--color-border)] last:border-0"
                  >
                    <td className="px-5 py-5 text-sm text-[var(--color-muted)]">
                      {record.classDate}
                    </td>

                    <td className="px-5 py-5 text-sm font-semibold text-white">
                      {record.attendanceScore}/5
                    </td>

                    <td className="px-5 py-5">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-gold)]">
                        <span className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />
                        {isPresent ? "Present" : "Absent"}
                      </span>
                    </td>

                    <td className="px-5 py-5 text-sm text-[var(--color-muted)]">
                      {record.remarks || "No remarks"}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default StudentAttendanceTab