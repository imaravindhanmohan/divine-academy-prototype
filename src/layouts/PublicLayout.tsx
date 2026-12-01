import type { ReactNode } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

interface PublicLayoutProps {
  children: ReactNode
}

function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-black)] text-[var(--color-white)]">
      <Navbar />

      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default PublicLayout