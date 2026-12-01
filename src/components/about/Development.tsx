function Development() {
  const areas = [
    "Physical Fitness",
    "Technical Skills",
    "Mental Focus",
    "Self Discipline",
    "Confidence",
    "Respect",
  ]

  return (
    <section className="bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--color-gold)]" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
                Student Development
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Developing The
              <span className="block text-[var(--color-gold)]">
                Complete Individual
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--color-muted)] sm:text-lg">
              Our goal is not simply to teach martial arts techniques or
              yoga movements. We want every student to develop qualities
              that make a positive difference in training and everyday life.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {areas.map((area, index) => (
              <div
                key={area}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 transition-all duration-300 hover:border-[var(--color-gold)]"
              >
                <span className="text-xs font-bold text-[var(--color-gold)]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="mt-3 text-sm font-semibold text-white sm:text-base">
                  {area}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Development