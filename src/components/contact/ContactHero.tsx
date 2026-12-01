function ContactHero() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-black)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--color-gold)]" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)] sm:text-sm">
              Contact Divine Academy
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Start Your
            <span className="block text-[var(--color-gold)]">
              Training Journey.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-lg">
            Have questions about our programs, branches or admissions?
            Get in touch with Divine Academy and take the first step.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ContactHero