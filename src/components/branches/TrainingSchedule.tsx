function TrainingSchedule() {
  return (
    <section className="bg-[var(--color-black)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--color-gold)]" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
                Training Schedule
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Train With{" "}
              <span className="text-[var(--color-gold)]">
                Consistency
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[var(--color-muted)]">
              Regular training builds discipline. Our structured sessions
              help students develop physical ability, technical skill and
              personal character.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 sm:p-10">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] p-6 text-center">
                <p className="text-3xl font-bold text-[var(--color-gold)]">
                  02
                </p>

                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)]">
                  Training Days
                </p>
              </div>

              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-black)] p-6 text-center">
                <p className="text-3xl font-bold text-[var(--color-gold)]">
                  10
                </p>

                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)]">
                  Maximum Score
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--color-border)] pt-6">
              <p className="text-sm font-semibold text-white">
                Regular Training
              </p>

              <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                Wednesday & Saturday sessions with structured attendance,
                technique, discipline, effort and fitness evaluation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrainingSchedule