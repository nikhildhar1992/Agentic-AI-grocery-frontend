import { useState } from 'react'
import { Outlet } from 'react-router-dom'

import { TopNav } from '../components/layout/TopNav'

export function AppLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <div className="app-shell">
      <TopNav
        isMobileMenuOpen={isMobileMenuOpen}
        onMenuToggle={() => setIsMobileMenuOpen((current) => !current)}
        onNavigate={closeMobileMenu}
      />
      <main className="app-content" onClick={closeMobileMenu}>
        <Outlet />
      </main>
    </div>
  )
}
