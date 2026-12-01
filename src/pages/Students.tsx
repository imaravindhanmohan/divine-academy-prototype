import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { useAcademyStore } from "../hooks/useAcademyStore"
import { useUserStore } from "../hooks/useUserStore"
import { branches } from "../data/branches"
import { groups } from "../data/groups"

function Students() {
  const navigate = useNavigate()
  const store = useAcademyStore()
  const { currentUser } = useUserStore()

  const [statusFilter, setStatusFilter] =
    useState<"active" | "inactive" | "all">("active")

  const filteredStudents = store.students.filter((student) => {
  if (
    currentUser?.role === "instructor" &&
    currentUser.branchId &&
    student.branchId !== currentUser.branchId
  ) {
    return false
  }

  if (statusFilter === "active") {
    return student.isActive
  }

  if (statusFilter === "inactive") {
    return !student.isActive
  }

  return true
})

  function getBranchName(branchId: string): string {
    return (
      branches.find((branch) => branch.id === branchId)?.name ??
      "Unknown"
    )
  }

  function getGroupName(groupId: string): string {
    return (
      groups.find((group) => group.id === groupId)?.name ??
      "Unknown"
    )
  }

  const activeStudentCount = store.students.filter(
    (student) => student.isActive
  ).length

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
            Academy Management
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Students
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
            View and manage students enrolled in Divine Academy.
          </p>
        </div>

        {currentUser?.role === "master" && (
        <button
          type="button"
          onClick={() => navigate("/students/new")}
          className="rounded-xl bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
        >
          + Add Student
        </button>
        )}
      </div>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)]">
            Active Students
          </p>

          <p className="mt-2 text-3xl font-bold text-[var(--color-gold)]">
            {activeStudentCount}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)]">
            Total Records
          </p>

          <p className="mt-2 text-3xl font-bold text-white">
            {store.students.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)]">
            Branches
          </p>

          <p className="mt-2 text-3xl font-bold text-white">
            {branches.length}
          </p>
        </div>
      </div>

      {/* Student Records */}
      <section className="mt-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="flex flex-col gap-4 border-b border-[var(--color-border)] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Student Records
            </h2>

            <p className="mt-1 text-sm text-[var(--color-muted)]">
              View and manage academy student records.
            </p>
          </div>

          {/* Status Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStatusFilter("active")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                statusFilter === "active"
                  ? "bg-[var(--color-gold)] text-black"
                  : "border border-[var(--color-border)] text-white hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              }`}
            >
              Active
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter("inactive")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                statusFilter === "inactive"
                  ? "bg-[var(--color-gold)] text-black"
                  : "border border-[var(--color-border)] text-white hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              }`}
            >
              Inactive
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                statusFilter === "all"
                  ? "bg-[var(--color-gold)] text-black"
                  : "border border-[var(--color-border)] text-white hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              }`}
            >
              All
            </button>
          </div>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-lg font-semibold text-white">
              No students found
            </p>

            <p className="mt-2 text-sm text-[var(--color-muted)]">
              There are no students matching the selected status.
            </p>

            {statusFilter !== "active" && (
              <button
                type="button"
                onClick={() => setStatusFilter("active")}
                className="mt-6 rounded-xl bg-[var(--color-gold)] px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
              >
                Show Active Students
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Student
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Student ID
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Branch
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Group
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Belt
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    onClick={() =>
                      navigate(`/students/${student.id}`)
                    }
                    className="cursor-pointer border-b border-[var(--color-border)] last:border-0 transition-colors hover:bg-white/[0.04]"
                  >
                    {/* Student */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-black)]">
                          <span className="text-sm font-bold text-[var(--color-gold)]">
                            {student.name.charAt(0).toUpperCase()}
                          </span>
                        </div>

                        <div>
                          <p className="font-semibold text-white transition-colors hover:text-[var(--color-gold)]">
                            {student.name}
                          </p>

                          <p className="mt-1 text-xs text-[var(--color-muted)]">
                            {student.phone}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Student ID */}
                    <td className="px-6 py-5 text-sm font-medium text-[var(--color-gold)]">
                      {student.studentCode}
                    </td>

                    {/* Branch */}
                    <td className="px-6 py-5 text-sm text-white">
                      {getBranchName(student.branchId)}
                    </td>

                    {/* Group */}
                    <td className="px-6 py-5 text-sm text-[var(--color-muted)]">
                      {getGroupName(student.groupId)}
                    </td>

                    {/* Belt */}
                    <td className="px-6 py-5">
                      <span className="inline-flex rounded-full border border-[var(--color-gold)]/30 px-3 py-1 text-xs font-semibold text-[var(--color-gold)]">
                        {student.belt}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-gold)]">
                        <span className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />

                        {student.isActive
                          ? "Active"
                          : "Inactive"}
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

export default Students




