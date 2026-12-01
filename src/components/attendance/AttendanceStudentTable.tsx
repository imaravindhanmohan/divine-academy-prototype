import { useState } from "react"
import type { Student } from "../../types/student"
import type { Attendance } from "../../types/attendance"

interface AttendanceStudentTableProps {
  students: Student[]
  classDate: string
  getExistingRecord: (studentId: string) => Attendance | undefined
  getBranchName: (branchId: string) => string
  getGroupName: (groupId: string) => string
  onSaveStudent: (studentId: string) => void
  onUpdateScores: (
    attendanceId: string,
    scores: {
      attendanceScore: number
      techniqueScore: number
      disciplineScore: number
      effortScore: number
      fitnessScore: number
    }
  ) => void
}

interface ScoreValues {
  attendanceScore: number
  techniqueScore: number
  disciplineScore: number
  effortScore: number
  fitnessScore: number
}

function AttendanceStudentTable({
  students,
  classDate,
  getExistingRecord,
  getBranchName,
  getGroupName,
  onSaveStudent,
  onUpdateScores,
}: AttendanceStudentTableProps) {
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null)
  const [scoreValues, setScoreValues] = useState<ScoreValues>({
    attendanceScore: 5,
    techniqueScore: 2,
    disciplineScore: 1,
    effortScore: 1,
    fitnessScore: 1,
  })

  function handleEditScores(
    studentId: string,
    record: Attendance
  ) {
    setEditingStudentId(studentId)

    setScoreValues({
      attendanceScore: record.attendanceScore,
      techniqueScore: record.techniqueScore,
      disciplineScore: record.disciplineScore,
      effortScore: record.effortScore,
      fitnessScore: record.fitnessScore,
    })
  }

  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]">
      <div className="border-b border-[var(--color-border)] px-6 py-5">
        <h2 className="text-lg font-semibold text-white">
          Students
        </h2>

        <p className="mt-1 text-sm text-[var(--color-muted)]">
          {students.length} active student
          {students.length === 1 ? "" : "s"} found.
        </p>
      </div>

      {!classDate ? (
        <div className="px-6 py-16 text-center">
          <p className="text-lg font-semibold text-white">
            Select a class date
          </p>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Choose a date above to begin recording attendance.
          </p>
        </div>
      ) : students.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <p className="text-lg font-semibold text-white">
            No students found
          </p>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Try selecting a different branch or group.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-left">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Student
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Branch
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Group
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Status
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

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => {
                const existingRecord = getExistingRecord(student.id)

                const attendanceScore =
                  existingRecord?.attendanceScore ?? 0

                const techniqueScore =
                  existingRecord?.techniqueScore ?? 0

                const disciplineScore =
                  existingRecord?.disciplineScore ?? 0

                const effortScore =
                  existingRecord?.effortScore ?? 0

                const fitnessScore =
                  existingRecord?.fitnessScore ?? 0

                const totalScore =
                  attendanceScore +
                  techniqueScore +
                  disciplineScore +
                  effortScore +
                  fitnessScore

                const isPresent =
                  existingRecord !== undefined &&
                  attendanceScore > 0

                const isAbsent =
                  existingRecord !== undefined &&
                  attendanceScore === 0

                return (
                  <tr
                    key={student.id}
                    className="border-b border-[var(--color-border)] last:border-0"
                  >
                    <td className="px-5 py-5">
                      <div>
                        <p className="font-semibold text-white">
                          {student.name}
                        </p>

                        <p className="mt-1 text-xs text-[var(--color-muted)]">
                          {student.studentCode}
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-5 text-sm text-white">
                      {getBranchName(student.branchId)}
                    </td>

                    <td className="px-5 py-5 text-sm text-[var(--color-muted)]">
                      {getGroupName(student.groupId)}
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

                        {isPresent ? "Present" : isAbsent ? "Absent" : "Not Recorded"}
                      </span>
                    </td>

                    <td className="px-5 py-5 text-sm text-white">
                      {attendanceScore}/5
                    </td>

                    <td className="px-5 py-5 text-sm text-white">
                      {techniqueScore}/2
                    </td>

                    <td className="px-5 py-5 text-sm text-white">
                      {disciplineScore}/1
                    </td>

                    <td className="px-5 py-5 text-sm text-white">
                      {effortScore}/1
                    </td>

                    <td className="px-5 py-5 text-sm text-white">
                      {fitnessScore}/1
                    </td>

                    <td className="px-5 py-5">
                      <span className="inline-flex rounded-full border border-[var(--color-gold)]/30 px-3 py-1 text-xs font-semibold text-[var(--color-gold)]">
                        {totalScore}/10
                      </span>
                    </td>

                    <td className="px-5 py-5">
                      <button
                        type="button"
                        onClick={() => existingRecord ? handleEditScores(student.id, existingRecord) : onSaveStudent(student.id)}
                        className="rounded-xl bg-[var(--color-gold)] px-4 py-2 text-xs font-semibold text-black transition hover:opacity-90"
                      >
                        {existingRecord ? "Edit Scores" : "Mark Present"}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
      {editingStudentId && (
        <div className="border-t border-[var(--color-border)] bg-black/20 px-6 py-6">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-white">
              Edit Scores
            </h3>

            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Update the performance scores for the selected student.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <label>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
  Attendance
</span>
<select
  value={scoreValues.attendanceScore > 0 ? "present" : "absent"}
  onChange={(event) =>
    setScoreValues(
        event.target.value === "present"
          ? {
              attendanceScore: 5,
              techniqueScore: 2,
              disciplineScore: 1,
              effortScore: 1,
              fitnessScore: 1,
            }
          : {
              attendanceScore: 0,
              techniqueScore: 0,
              disciplineScore: 0,
              effortScore: 0,
              fitnessScore: 0,
            }
      )
  }
  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
>
  <option value="present">Present</option>
  <option value="absent">Absent</option>
</select>
</label>

            <label>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                Technique / 2
              </span>
              <input
                type="number"
                min="0"
                max="2"
                value={scoreValues.techniqueScore}
                onChange={(event) =>
                  setScoreValues({
                    ...scoreValues,
                    techniqueScore: Math.min(2, Math.max(0, Number(event.target.value))),
                  })
                }
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </label>

            <label>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                Discipline / 1
              </span>
              <input
                type="number"
                min="0"
                max="1"
                value={scoreValues.disciplineScore}
                onChange={(event) =>
                  setScoreValues({
                    ...scoreValues,
                    disciplineScore: Math.min(1, Math.max(0, Number(event.target.value))),
                  })
                }
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </label>

            <label>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                Effort / 1
              </span>
              <input
                type="number"
                min="0"
                max="1"
                value={scoreValues.effortScore}
                onChange={(event) =>
                  setScoreValues({
                    ...scoreValues,
                    effortScore: Math.min(1, Math.max(0, Number(event.target.value))),
                  })
                }
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </label>

            <label>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                Fitness / 1
              </span>
              <input
                type="number"
                min="0"
                max="1"
                value={scoreValues.fitnessScore}
                onChange={(event) =>
                  setScoreValues({
                    ...scoreValues,
                    fitnessScore: Math.min(1, Math.max(0, Number(event.target.value))),
                  })
                }
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-white outline-none focus:border-[var(--color-gold)]"
              />
            </label>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="text-sm text-[var(--color-muted)]">
              Total:{" "}
              <span className="font-semibold text-[var(--color-gold)]">
                {scoreValues.attendanceScore +
                  scoreValues.techniqueScore +
                  scoreValues.disciplineScore +
                  scoreValues.effortScore +
                  scoreValues.fitnessScore}
                /10
              </span>
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setEditingStudentId(null)}
                className="rounded-xl border border-[var(--color-border)] px-4 py-2 text-xs font-semibold text-white transition hover:border-[var(--color-gold)]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  const record = students
                    .map((student) => getExistingRecord(student.id))
                    .find(
                      (item) =>
                        item !== undefined &&
                        item.studentId === editingStudentId
                    )

                  if (!record) {
                    return
                  }

                  onUpdateScores(record.id, scoreValues)
                  setEditingStudentId(null)
                }}
                className="rounded-xl bg-[var(--color-gold)] px-5 py-2 text-xs font-semibold text-black transition hover:opacity-90"
              >
                Save Scores
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default AttendanceStudentTable






















