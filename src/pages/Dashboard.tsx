import { useNavigate } from "react-router-dom"

import { useAcademyStore } from "../hooks/useAcademyStore"
import { branches } from "../data/branches"

function Dashboard() {
  const navigate = useNavigate()

  const store = useAcademyStore()

  const activeStudents = store.students.filter(
    (student) => student.isActive
  ).length

  const activeInstructors = store.instructors.filter(
    (instructor) => instructor.isActive
  ).length

  const stats = [
    {
      title: "Students",
      value: activeStudents,
      description: "Active students",
      path: "/students",
    },
    {
      title: "Instructors",
      value: activeInstructors,
      description: "Active instructors",
      path: "/instructors",
    },
    {
      title: "Branches",
      value: branches.length,
      description: "Academy branches",
      path: "/branches",
    },
    {
      title: "Attendance Records",
      value: store.attendance.length,
      description: "Recorded attendance",
      path: "/attendance",
    },
    {
      title: "Promotions",
      value: store.promotions.length,
      description: "Belt promotions",
      path: "/promotions",
    },
  ]

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
          Divine Academy
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Master Dashboard
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
          Academy overview and management summary.
        </p>
      </div>

      {/* Statistics */}
      <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => navigate(item.path)}
            className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 text-left transition hover:-translate-y-1 hover:border-[var(--color-gold)]/60 hover:bg-white/[0.03]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)]">
              {item.title}
            </p>

            <p className="mt-3 text-3xl font-bold text-[var(--color-gold)]">
              {item.value}
            </p>

            <p className="mt-2 text-xs text-[var(--color-muted)] transition-colors group-hover:text-white">
              {item.description}
            </p>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-gold)] opacity-0 transition-opacity group-hover:opacity-100">
              Open →
            </p>
          </button>
        ))}
      </section>

      {/* Main Dashboard */}
      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Quick Actions */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
            Management
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            Quick Actions
          </h2>

          <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
            Quickly access the most common academy management tasks.
          </p>

          <div className="mt-6 grid gap-3">
            <button
              type="button"
              onClick={() => navigate("/students/new")}
              className="rounded-xl border border-[var(--color-gold)]/30 px-4 py-3 text-left text-sm font-semibold text-white transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/5 hover:text-[var(--color-gold)]"
            >
              <span className="flex items-center justify-between">
                <span>Add Student</span>
                <span>→</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/instructors")}
              className="rounded-xl border border-[var(--color-gold)]/30 px-4 py-3 text-left text-sm font-semibold text-white transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/5 hover:text-[var(--color-gold)]"
            >
              <span className="flex items-center justify-between">
                <span>Manage Instructors</span>
                <span>→</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/attendance")}
              className="rounded-xl border border-[var(--color-gold)]/30 px-4 py-3 text-left text-sm font-semibold text-white transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/5 hover:text-[var(--color-gold)]"
            >
              <span className="flex items-center justify-between">
                <span>Mark Attendance</span>
                <span>→</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/promotions")}
              className="rounded-xl border border-[var(--color-gold)]/30 px-4 py-3 text-left text-sm font-semibold text-white transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/5 hover:text-[var(--color-gold)]"
            >
              <span className="flex items-center justify-between">
                <span>Promote Student</span>
                <span>→</span>
              </span>
            </button>
          </div>
        </div>

        {/* Academy Status */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
            Overview
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            Academy Status
          </h2>

          <div className="mt-6 space-y-5">
            <button
              type="button"
              onClick={() => navigate("/students")}
              className="flex w-full items-center justify-between border-b border-[var(--color-border)] pb-4 text-left"
            >
              <span className="text-sm text-[var(--color-muted)]">
                Active Students
              </span>

              <span className="font-semibold text-[var(--color-gold)]">
                {activeStudents}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/instructors")}
              className="flex w-full items-center justify-between border-b border-[var(--color-border)] pb-4 text-left"
            >
              <span className="text-sm text-[var(--color-muted)]">
                Active Instructors
              </span>

              <span className="font-semibold text-[var(--color-gold)]">
                {activeInstructors}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/branches")}
              className="flex w-full items-center justify-between border-b border-[var(--color-border)] pb-4 text-left"
            >
              <span className="text-sm text-[var(--color-muted)]">
                Branches
              </span>

              <span className="font-semibold text-[var(--color-gold)]">
                {branches.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/promotions")}
              className="flex w-full items-center justify-between border-b border-[var(--color-border)] pb-4 text-left"
            >
              <span className="text-sm text-[var(--color-muted)]">
                Promotions
              </span>

              <span className="font-semibold text-[var(--color-gold)]">
                {store.promotions.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/attendance")}
              className="flex w-full items-center justify-between text-left"
            >
              <span className="text-sm text-[var(--color-muted)]">
                Attendance Records
              </span>

              <span className="font-semibold text-[var(--color-gold)]">
                {store.attendance.length}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Management Navigation */}
      <section className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
          Academy Management
        </p>

        <h2 className="mt-2 text-xl font-semibold text-white">
          Management Areas
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => navigate("/students")}
            className="rounded-xl border border-[var(--color-border)] px-4 py-4 text-left transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/5"
          >
            <p className="font-semibold text-white">Students</p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Manage student records
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate("/instructors")}
            className="rounded-xl border border-[var(--color-border)] px-4 py-4 text-left transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/5"
          >
            <p className="font-semibold text-white">Instructors</p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Manage academy instructors
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate("/attendance")}
            className="rounded-xl border border-[var(--color-border)] px-4 py-4 text-left transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/5"
          >
            <p className="font-semibold text-white">Attendance</p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Record and manage attendance
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate("/promotions")}
            className="rounded-xl border border-[var(--color-border)] px-4 py-4 text-left transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/5"
          >
            <p className="font-semibold text-white">Promotions</p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Manage belt promotions
            </p>
          </button>
        </div>
      </section>
    </main>
  )
}

export default Dashboard
