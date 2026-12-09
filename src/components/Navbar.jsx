import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/profile'

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const handleNavClick = (id) => {
    setActiveSection(id)
    setMobileMenuOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-canvas/90 backdrop-blur-md border-b border-border shadow-[0_4px_20px_rgba(24,28,36,0.04)]'
          : 'bg-canvas/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="section-container flex h-16 items-center justify-between gap-4"
      >
        {/* Left: Personal Branding */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="inline-flex items-center gap-2.5 text-ink no-underline group min-w-0"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-xs font-bold tracking-tight text-white transition-colors group-hover:bg-accent">
            {PROFILE.initials}
          </span>
          <span className="truncate font-display text-sm sm:text-base font-semibold tracking-tight text-ink">
            {PROFILE.name}
          </span>
        </a>

        {/* Center: Desktop Section Links */}
        <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors no-underline ${
                    isActive
                      ? 'bg-accent-soft text-accent-hover'
                      : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right: Resume Download CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink no-underline transition-all hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-ink transition-colors hover:bg-surface-muted"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-surface px-5 py-4 shadow-lg"
        >
          <ul className="flex flex-col gap-1 list-none m-0 p-0">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => handleNavClick(link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium no-underline transition-colors ${
                      isActive
                        ? 'bg-accent-soft text-accent-hover'
                        : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="mt-4 pt-3 border-t border-border">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
