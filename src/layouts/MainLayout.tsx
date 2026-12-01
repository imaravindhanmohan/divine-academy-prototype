import type { ReactNode } from "react"

interface MainLayoutProps {
  children: ReactNode
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--color-black)] text-[var(--color-white)]">
      {children}
    </div>
  )
}

export default MainLayout