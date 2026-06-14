interface MobileMenuButtonProps {
  isOpen: boolean
  onClick: () => void
}

export function MobileMenuButton({ isOpen, onClick }: MobileMenuButtonProps) {
  return (
    <button
      type="button"
      className="mobile-menu-button"
      aria-label="Toggle navigation menu"
      aria-expanded={isOpen}
      onClick={onClick}
    >
      <span />
      <span />
      <span />
    </button>
  )
}
