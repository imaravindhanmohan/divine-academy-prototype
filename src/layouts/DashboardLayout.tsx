import type { ReactNode } from "react"

interface DashboardLayoutProps {
  children: ReactNode
}

function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--color-black)] text-[var(--color-white)]">
      {children}
    </div>
  )
}

export default DashboardLayout