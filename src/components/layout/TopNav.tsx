import { NavLink } from 'react-router-dom'

import { MobileMenuButton } from './MobileMenuButton'

interface TopNavProps {
  isMobileMenuOpen: boolean
  onMenuToggle: () => void
  onNavigate: () => void
}

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/compare', label: 'Compare' },
  { to: '/history', label: 'History' },
  { to: '/settings', label: 'Settings' },
]

export function TopNav({ isMobileMenuOpen, onMenuToggle, onNavigate }: TopNavProps) {
  return (
    <header className="top-nav-wrapper">
      <div className="top-nav">
        <NavLink to="/" className="app-brand" onClick={onNavigate}>
          Grocery Price Compass
        </NavLink>

        <MobileMenuButton isOpen={isMobileMenuOpen} onClick={onMenuToggle} />

        <nav className={`top-nav-links ${isMobileMenuOpen ? 'is-open' : ''}`} aria-label="Main">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `top-nav-link ${isActive ? 'is-active' : ''}`}
              onClick={onNavigate}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
