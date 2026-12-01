import { useState } from "react"

import { useAcademyStore } from "../hooks/useAcademyStore"

import { addPromotion } from "../store/academyStore"

import PromotionForm from "../components/promotions/PromotionForm"

function Promotions() {
  const store = useAcademyStore()

  const [selectedStudentId, setSelectedStudentId] =
    useState("")

  const [selectedBelt, setSelectedBelt] =
    useState("")

  const getStudentName = (studentId: string): string => {
    return (
      store.students.find(
        (student) => student.id === studentId
      )?.name ?? "Unknown"
    )
  }

  function handlePromote() {
    if (
      !selectedStudentId ||
      !selectedBelt
    ) {
      window.alert(
        "Please select a student and a belt."
      )

      return
    }

    const student = store.students.find(
      (item) =>
        item.id === selectedStudentId
    )

    if (!student) {
      return
    }

    addPromotion({
      studentId: student.id,
      previousBelt: student.belt,
      newBelt: selectedBelt,
      promotionDate: new Date()
        .toISOString()
        .split("T")[0],
      remarks: "Promoted by Master",
    })

    setSelectedStudentId("")
    setSelectedBelt("")

    window.alert(
      "Student promoted successfully."
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
            Academy Management
          </p>

          <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Promotions
          </h1>

          <p className="mt-3 text-sm text-[var(--color-muted)]">
            Track student belt promotion history.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-card)] px-5 py-4">
          <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">
            Total Promotions
          </p>

          <p className="mt-1 text-2xl font-bold text-[var(--color-gold)]">
            {store.promotions.length}
          </p>
        </div>
      </div>

      <div className="mt-10">
        <PromotionForm
          students={store.students.filter(
            (student) => student.isActive
          )}
          selectedStudentId={selectedStudentId}
          selectedBelt={selectedBelt}
          onStudentChange={setSelectedStudentId}
          onBeltChange={setSelectedBelt}
          onPromote={handlePromote}
        />
      </div>
      <section className="mt-10 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="border-b border-[var(--color-border)] px-6 py-5">
          <h2 className="text-lg font-semibold text-white">
            Promotion History
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                  Student
                </th>

                <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                  Previous Belt
                </th>

                <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                  New Belt
                </th>

                <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                  Promotion Date
                </th>

                <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                  Remarks
                </th>
              </tr>
            </thead>

            <tbody>
              {store.promotions.map((promotion) => (
                <tr
                  key={promotion.id}
                  className="border-b border-[var(--color-border)] last:border-0"
                >
                  <td className="px-6 py-5 text-white">
                    {getStudentName(promotion.studentId)}
                  </td>

                  <td className="px-6 py-5 text-[var(--color-muted)]">
                    {promotion.previousBelt}
                  </td>

                  <td className="px-6 py-5">
                    <span className="inline-flex rounded-full border border-[var(--color-gold)]/30 px-3 py-1 text-xs font-semibold text-[var(--color-gold)]">
                      {promotion.newBelt}
                    </span>
                  </td>

                  <td className="px-6 py-5 text-[var(--color-muted)]">
                    {promotion.promotionDate}
                  </td>

                  <td className="px-6 py-5 text-[var(--color-muted)]">
                    {promotion.remarks}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default Promotions







