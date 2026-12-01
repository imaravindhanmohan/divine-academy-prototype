import { Link } from "react-router-dom"
import { programs } from "../../data/programs"

function ProgramsPreview() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
              What We Teach
            </span>

            <span className="h-px w-8 bg-[var(--color-gold)]" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Training For{" "}
            <span className="text-[var(--color-gold)]">
              Body & Mind
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[var(--color-muted)]">
            Build strength, discipline, flexibility and confidence through
            carefully structured training programs.
          </p>
        </div>

        {/* Program Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {programs
            .filter((program) => program.isActive)
            .map((program, index) => (
              <article
                key={program.id}
                className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)] sm:p-10"
              >
                {/* Decorative Number */}
                <div
                  className="absolute -right-4 -top-8 text-8xl font-bold text-[var(--color-gold)]/5"
                  aria-hidden="true"
                >
                  0{index + 1}
                </div>

                {/* Program Icon */}
                <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-black)]">
                  <span className="text-xl font-bold text-[var(--color-gold)]">
                    {program.name.charAt(0)}
                  </span>
                </div>

                {/* Program Name */}
                <h3 className="relative mt-7 text-2xl font-semibold text-white">
                  {program.name}
                </h3>

                {/* Program Description */}
                <p className="relative mt-4 max-w-xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
                  {program.description}
                </p>

                {/* Learn More */}
                <Link
                  to="/programs"
                  className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-gold)] transition-all duration-300 hover:gap-3"
                >
                  Learn More
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
        </div>

        {/* View All */}
        <div className="mt-10 text-center">
          <Link
            to="/programs"
            className="inline-flex items-center justify-center rounded-lg border border-[var(--color-border)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
          >
            View All Programs
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProgramsPreview