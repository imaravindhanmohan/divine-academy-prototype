import { Link } from "react-router-dom"
import { branches } from "../../data/branches"

function BranchCards() {
  const activeBranches = branches.filter((branch) => branch.isActive)

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
            Training Locations
          </span>

          <span className="h-px w-8 bg-[var(--color-gold)]" />
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Find Your{" "}
          <span className="text-[var(--color-gold)]">
            Branch
          </span>
        </h2>

        <p className="mt-5 text-base leading-7 text-[var(--color-muted)]">
          Train with purpose at one of our active academy locations.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activeBranches.map((branch, index) => (
            <article
              key={branch.id}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)]"
            >
              <div
                className="absolute -right-3 -top-5 text-7xl font-bold text-[var(--color-gold)]/5"
                aria-hidden="true"
              >
                0{index + 1}
              </div>

              <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-black)]">
                <span className="text-xl font-bold text-[var(--color-gold)]">
                  {branch.name.charAt(0)}
                </span>
              </div>

              <h3 className="relative mt-7 text-2xl font-semibold text-white">
                {branch.name}
              </h3>

              <p className="relative mt-4 text-sm leading-7 text-[var(--color-muted)]">
                {branch.address || "Training location details coming soon."}
              </p>

              <div className="relative mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-gold)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />
                Active Branch
              </div>

              <Link
                to="/contact"
                className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-gold)] transition-all duration-300 hover:gap-3"
              >
                Enquire About This Branch
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BranchCards