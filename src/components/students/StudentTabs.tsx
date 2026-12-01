export type StudentTab =
  | "profile"
  | "attendance"
  | "scores"
  | "promotions"
  | "history"

interface StudentTabsProps {
  activeTab: StudentTab
  onTabChange: (tab: StudentTab) => void
}

const tabs: {
  id: StudentTab
  label: string
}[] = [
  {
    id: "profile",
    label: "Profile",
  },
  {
    id: "attendance",
    label: "Attendance",
  },
  {
    id: "scores",
    label: "Scores",
  },
  {
    id: "promotions",
    label: "Promotions",
  },
  {
    id: "history",
    label: "History",
  },
]

function StudentTabs({
  activeTab,
  onTabChange,
}: StudentTabsProps) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
            activeTab === tab.id
              ? "bg-[var(--color-gold)] text-black"
              : "border border-[var(--color-border)] text-white hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default StudentTabs