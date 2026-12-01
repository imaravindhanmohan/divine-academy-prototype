import { useState } from "react"
import { useAcademyStore } from "../hooks/useAcademyStore"
import { addInstructor, removeInstructor } from "../store/academyStore"
import InstructorPromotionForm from "../components/instructors/InstructorPromotionForm"
import { branches } from "../data/branches"

function Instructors() {
  const store = useAcademyStore()

  const [selectedStudentId, setSelectedStudentId] =
    useState("")

  const [selectedBranchId, setSelectedBranchId] =
    useState("")
  function handleRemoveInstructor(instructorId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to remove this instructor?"
    )

    if (!confirmed) {
      return
    }

    const success = removeInstructor(instructorId)

    if (!success) {
      window.alert("Unable to remove instructor.")
      return
    }

    window.alert("Instructor removed successfully.")
  }
  const getStudentName = (studentId: string): string => {
    return (
      store.students.find(
        (student) => student.id === studentId
      )?.name ?? "Unknown"
    )
  }

  const getBranchName = (branchId: string): string => {
    return (
      branches.find((branch) => branch.id === branchId)?.name ??
      "Unknown"
    )
  }

  const activeInstructors = store.instructors.filter(
    (instructor) => instructor.isActive
  )

  function handlePromoteToInstructor() {
    if (!selectedStudentId || !selectedBranchId) {
      window.alert(
        "Please select a student and a branch."
      )

      return
    }

    const success = addInstructor(
      selectedStudentId,
      selectedBranchId
    )

    if (!success) {
      window.alert(
        "This student is already an active instructor."
      )

      return
    }

    setSelectedStudentId("")
    setSelectedBranchId("")

    window.alert(
      "Student promoted to instructor successfully."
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
            Instructors
          </h1>

          <p className="mt-3 text-sm text-[var(--color-muted)]">
            Manage academy instructors and branch assignments.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-card)] px-5 py-4">
          <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">
            Active Instructors
          </p>

          <p className="mt-1 text-2xl font-bold text-[var(--color-gold)]">
            {activeInstructors.length}
          </p>
        </div>
      </div>

      <div className="mt-10">
        <InstructorPromotionForm
          students={store.students.filter(
            (student) =>
              student.isActive &&
              !store.instructors.some(
                (instructor) =>
                  instructor.studentId === student.id &&
                  instructor.isActive
              )
          )}
          branches={branches.filter(
            (branch) => branch.isActive
          )}
          selectedStudentId={selectedStudentId}
          selectedBranchId={selectedBranchId}
          onStudentChange={setSelectedStudentId}
          onBranchChange={setSelectedBranchId}
          onPromote={handlePromoteToInstructor}
        />
      </div>

      <section className="mt-10 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="border-b border-[var(--color-border)] px-6 py-5">
          <h2 className="text-lg font-semibold text-white">
            Instructor Records
          </h2>
        </div>

        {activeInstructors.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-lg font-semibold text-white">
              No instructors found
            </p>

            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Promote a student to instructor to see records here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Instructor
                  </th>

                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Code
                  </th>

                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Branch
                  </th>

                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Joined
                  <th className="px-6 py-4 text-left text-xs uppercase text-[var(--color-muted)]">
                    Actions
                  </th>
                  </th>
                </tr>
              </thead>

              <tbody>
                {activeInstructors.map((instructor) => (
                  <tr
                    key={instructor.id}
                    className="border-b border-[var(--color-border)] last:border-0"
                  >
                    <td className="px-6 py-5 text-white">
                      {getStudentName(instructor.studentId)}
                    </td>

                    <td className="px-6 py-5 text-[var(--color-muted)]">
                      {instructor.instructorCode}
                    </td>

                    <td className="px-6 py-5 text-[var(--color-muted)]">
                      {getBranchName(instructor.branchId)}
                    </td>

                    <td className="px-6 py-5 text-[var(--color-muted)]">
                      {instructor.joinedDate}
                    </td>

                    <td className="px-6 py-5">
                      <button
                        type="button"
                        onClick={() =>
                          handleRemoveInstructor(instructor.id)
                        }
                        className="rounded-lg border border-red-500/30 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                      >
                        Remove
                      </button>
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

export default Instructors











