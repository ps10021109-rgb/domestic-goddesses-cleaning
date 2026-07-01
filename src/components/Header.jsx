import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { siteContent } from '../data/content'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav' : 'bg-transparent'
      }`}
    >
      {/* Hanging shield logo — top left, extends into hero */}
      <Logo variant="header" className="absolute left-3 sm:left-6 lg:left-8 top-0 z-[60]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end lg:justify-between h-16 md:h-20">
          {/* Spacer so nav stays centred on desktop */}
          <div className="hidden lg:block w-[140px] xl:w-[160px] shrink-0" aria-hidden="true" />

          <nav className="hidden lg:flex items-center justify-center gap-8 flex-1" aria-label="Main navigation">
            {siteContent.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  link.active
                    ? 'text-gold border-b-2 border-gold pb-0.5'
                    : 'text-white/80'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden lg:inline-flex btn-outline-gold text-sm py-2 px-5">
              Get in Touch
            </a>

            <button
              type="button"
              className="lg:hidden p-2 text-white hover:text-gold transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 glass-nav z-40">
          <nav className="flex flex-col items-center gap-6 pt-10" aria-label="Mobile navigation">
            {siteContent.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-lg font-medium transition-colors hover:text-gold ${
                  link.active ? 'text-gold' : 'text-white/80'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-gold mt-4"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
