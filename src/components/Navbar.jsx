import { useEffect, useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Juice', href: '#products' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Experience', href: '#immersive' },
  { label: 'Story', href: '#about' },
]

export default function Navbar({ bagCount = 0, onOpenBag }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-editorial ${
        scrolled
          ? 'bg-cream/85 py-3.5 shadow-[0_8px_30px_rgba(20,43,30,0.06)] backdrop-blur-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand Wordmark */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-forest focus:outline-none"
          aria-label="MANGO Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-mango-yellow transition-transform duration-500 ease-editorial group-hover:scale-105">
            {/* Minimalist Mango Drop Mark */}
            <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d="M16 4C16 4 24 12.2 24 18.5C24 23.1944 20.4183 27 16 27C11.5817 27 8 23.1944 8 18.5C8 12.2 16 4 16 4Z"
                fill="#FF6B00"
              />
              <path
                d="M16.5 4.2C18.5 2.5 21.8 2.2 23.2 3.8C21.8 5.8 18.8 6 16.5 4.2Z"
                fill="#142B1E"
              />
            </svg>
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight text-forest">
            MANGO
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-semibold tracking-wide text-forest/80 transition-colors duration-300 hover:text-forest after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-mango-orange after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBag}
            className="group relative inline-flex items-center gap-2 rounded-full border border-forest/15 bg-cream/90 px-4 py-2 text-sm font-semibold text-forest transition-all duration-300 ease-editorial hover:border-forest hover:bg-forest hover:text-cream"
          >
            <ShoppingBag className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span className="hidden sm:inline">Tasting Bag</span>
            {bagCount > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-mango-orange px-1.5 text-[11px] font-bold text-white">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-forest/10 bg-cream/95 px-6 py-6 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl font-bold tracking-tight text-forest transition-colors hover:text-mango-orange"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
