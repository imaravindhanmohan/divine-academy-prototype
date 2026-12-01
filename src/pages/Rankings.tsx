import { useAcademyStore } from "../hooks/useAcademyStore"

function Rankings() {
  const store = useAcademyStore()

  const rankingData = store.students
    .filter((student) => student.isActive)
    .map((student) => {
      const studentRecords = store.attendance.filter(
        (record) => record.studentId === student.id
      )

      const totalScore = studentRecords.reduce(
        (sum, record) => sum + record.totalScore,
        0
      )

      return {
        student,
        totalScore,
        recordCount: studentRecords.length,
      }
    })
    .filter((item) => item.recordCount > 0)
    .sort((a, b) => b.totalScore - a.totalScore)
    .map((item, index) => ({
      ...item,
      position: index + 1,
    }))

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
          Academy Performance
        </p>

        <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
          Rankings
        </h1>

        <p className="mt-3 text-sm text-[var(--color-muted)]">
          Student leaderboard based on attendance and performance scores.
        </p>
      </div>

      <section className="mt-10 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="border-b border-[var(--color-border)] px-6 py-5">
          <h2 className="text-lg font-semibold text-white">
            Leaderboard
          </h2>
        </div>

        {rankingData.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="font-semibold text-white">
              No ranking data available
            </p>

            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Rankings will appear once students have performance records.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Rank
                  </th>

                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Student
                  </th>

                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Student ID
                  </th>

                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Records
                  </th>

                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Total Score
                  </th>
                </tr>
              </thead>

              <tbody>
                {rankingData.map((ranking) => (
                  <tr
                    key={ranking.student.id}
                    className="border-b border-[var(--color-border)] last:border-0"
                  >
                    <td className="px-6 py-5">
                      <span className="font-bold text-[var(--color-gold)]">
                        #{ranking.position}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-white">
                      {ranking.student.name}
                    </td>

                    <td className="px-6 py-5 text-[var(--color-muted)]">
                      {ranking.student.studentCode}
                    </td>

                    <td className="px-6 py-5 text-[var(--color-muted)]">
                      {ranking.recordCount}
                    </td>

                    <td className="px-6 py-5">
                      <span className="inline-flex rounded-full border border-[var(--color-gold)]/30 px-3 py-1 text-xs font-semibold text-[var(--color-gold)]">
                        {ranking.totalScore}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}

export default Rankings