import { programs } from "../../data/programs"

function ProgramCards() {
  const activePrograms = programs.filter((program) => program.isActive)

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
              Training Programs
            </span>

            <span className="h-px w-8 bg-[var(--color-gold)]" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Choose Your
            <span className="text-[var(--color-gold)]"> Path</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[var(--color-muted)]">
            Structured training designed to help students build physical
            ability, mental focus and lifelong discipline.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {activePrograms.map((program, index) => (
            <article
              key={program.id}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)] sm:p-10"
            >
              <div
                className="absolute -right-4 -top-8 text-8xl font-bold text-[var(--color-gold)]/5"
                aria-hidden="true"
              >
                0{index + 1}
              </div>

              <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-black)]">
                <span className="text-xl font-bold text-[var(--color-gold)]">
                  {program.name.charAt(0)}
                </span>
              </div>

              <h3 className="relative mt-7 text-2xl font-semibold text-white">
                {program.name}
              </h3>

              <p className="relative mt-4 text-sm leading-7 text-[var(--color-muted)] sm:text-base">
                {program.description}
              </p>

              <div className="relative mt-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-gold)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />
                Active Program
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProgramCards