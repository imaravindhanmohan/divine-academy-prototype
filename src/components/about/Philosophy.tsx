function Philosophy() {
  const values = [
    {
      number: "01",
      title: "Discipline",
      description:
        "Build consistency, self-control and the determination to keep improving.",
    },
    {
      number: "02",
      title: "Strength",
      description:
        "Develop physical fitness, mental resilience and confidence through training.",
    },
    {
      number: "03",
      title: "Character",
      description:
        "Grow with respect, responsibility, confidence and integrity.",
    },
  ]

  return (
    <section className="bg-[var(--color-black)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[var(--color-gold)]" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
              Our Philosophy
            </span>

            <span className="h-px w-8 bg-[var(--color-gold)]" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Training That Builds
            <span className="block text-[var(--color-gold)]">
              More Than Skill
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[var(--color-muted)]">
            Our training is built around three principles that guide every
            student's journey.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.number}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)]"
            >
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--color-gold)]">
                {value.number}
              </p>

              <h3 className="mt-5 text-2xl font-semibold text-white">
                {value.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--color-muted)] sm:text-base">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Philosophy