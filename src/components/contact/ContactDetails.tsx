import { academyInfo } from "../../data/academyInfo"
import { branches } from "../../data/branches"

function ContactDetails() {
  const activeBranches = branches.filter((branch) => branch.isActive)

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
          Get In Touch
        </span>
      </div>

      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Let's{" "}
        <span className="text-[var(--color-gold)]">
          Connect
        </span>
      </h2>

      <p className="mt-5 text-base leading-8 text-[var(--color-muted)]">
        Whether you are interested in joining the academy, learning
        about our programs or finding a nearby branch, we're here to
        help.
      </p>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
          Academy
        </p>

        <h3 className="mt-3 text-xl font-semibold text-white">
          {academyInfo.name}
        </h3>

        <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
          {academyInfo.tagline}
        </p>

        {academyInfo.phone && (
          <p className="mt-4 text-sm text-[var(--color-muted)]">
            {academyInfo.phone}
          </p>
        )}

        {academyInfo.email && (
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            {academyInfo.email}
          </p>
        )}

        {academyInfo.address && (
          <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
            {academyInfo.address}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
          Training Branches
        </p>

        <div className="mt-5 space-y-4">
          {activeBranches.map((branch) => (
            <div
              key={branch.id}
              className="border-b border-[var(--color-border)] pb-4 last:border-0 last:pb-0"
            >
              <p className="font-semibold text-white">
                {branch.name}
              </p>

              <p className="mt-1 text-sm leading-6 text-[var(--color-muted)]">
                {branch.address ||
                  "Training location details coming soon."}
              </p>

              {branch.phone && (
                <p className="mt-2 text-xs text-[var(--color-gold)]">
                  {branch.phone}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ContactDetails