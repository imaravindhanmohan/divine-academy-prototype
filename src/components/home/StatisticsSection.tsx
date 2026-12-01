import { branches } from "../../data/branches"
import { programs } from "../../data/programs"

function StatisticsSection() {
  const statistics = [
    {
      value: branches.length,
      label: "Academy Branches",
    },
    {
      value: programs.length,
      label: "Core Programs",
    },
    {
      value: 2,
      label: "Training Days",
    },
    {
      value: 10,
      label: "Maximum Score",
    },
  ]

  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-card)] py-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {statistics.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-[var(--color-gold)] sm:text-4xl">
                {stat.value}
              </div>

              <p className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-[var(--color-muted)] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatisticsSection