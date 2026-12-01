function TrainingDetails() {
  const trainingPoints = [
    {
      number: "01",
      title: "Structured Training",
      description:
        "Training sessions follow a structured approach that develops skills progressively.",
    },
    {
      number: "02",
      title: "Physical Development",
      description:
        "Students develop strength, flexibility, fitness, coordination and body control.",
    },
    {
      number: "03",
      title: "Mental Discipline",
      description:
        "Training encourages focus, patience, confidence and consistent effort.",
    },
    {
      number: "04",
      title: "Character Building",
      description:
        "Respect, responsibility, discipline and confidence are part of the journey.",
    },
  ]

  return (
    <section className="bg-[var(--color-black)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--color-gold)]" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
                The Training Approach
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Training With
              <span className="block text-[var(--color-gold)]">
                Purpose
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-[var(--color-muted)] sm:text-lg">
              Every session is designed to help students improve step by
              step while developing the discipline and mindset needed for
              long-term growth.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {trainingPoints.map((point) => (
              <article
                key={point.number}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition-all duration-300 hover:border-[var(--color-gold)]"
              >
                <span className="text-xs font-bold tracking-[0.2em] text-[var(--color-gold)]">
                  {point.number}
                </span>

                <h3 className="mt-4 text-lg font-semibold text-white">
                  {point.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                  {point.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrainingDetails