import { Link } from "react-router-dom"
import { branches } from "../../data/branches"

function BranchesPreview() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
              Our Locations
            </span>

            <span className="h-px w-8 bg-[var(--color-gold)]" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Train At A{" "}
            <span className="text-[var(--color-gold)]">
              Divine Academy
            </span>{" "}
            Branch
          </h2>

          <p className="mt-5 text-base leading-7 text-[var(--color-muted)]">
            Find a Divine Academy training location and begin your journey
            toward strength, discipline and character.
          </p>
        </div>

        {/* Branch Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {branches
            .filter((branch) => branch.isActive)
            .map((branch, index) => (
              <article
                key={branch.id}
                className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)] sm:p-8"
              >
                {/* Number */}
                <div
                  className="absolute -right-3 -top-5 text-7xl font-bold text-[var(--color-gold)]/5"
                  aria-hidden="true"
                >
                  0{index + 1}
                </div>

                {/* Location Icon */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-black)]">
                  <span className="text-lg text-[var(--color-gold)]">
                    •
                  </span>
                </div>

                {/* Branch Name */}
                <h3 className="relative mt-6 text-xl font-semibold text-white">
                  {branch.name}
                </h3>

                {/* Address */}
                <p className="relative mt-3 text-sm leading-6 text-[var(--color-muted)]">
                  {branch.address ||
                    "Training location details coming soon."}
                </p>

                {/* Active Status */}
                <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-gold)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />
                  Active Branch
                </div>
              </article>
            ))}
        </div>

        {/* View All Branches */}
        <div className="mt-10 text-center">
          <Link
            to="/branches"
            className="inline-flex items-center justify-center rounded-lg border border-[var(--color-border)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
          >
            View All Branches
          </Link>
        </div>
      </div>
    </section>
  )
}

export default BranchesPreview