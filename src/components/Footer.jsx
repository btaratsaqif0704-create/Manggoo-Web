import { useState } from 'react'
import { Check, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer id="footer" className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <a href="#hero" className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mango-yellow">
                  <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
                    <path
                      d="M16 4C16 4 24 12.2 24 18.5C24 23.1944 20.4183 27 16 27C11.5817 27 8 23.1944 8 18.5C8 12.2 16 4 16 4Z"
                      fill="#FF6B00"
                    />
                  </svg>
                </span>
                <span className="font-display text-2xl font-extrabold tracking-tight text-cream">
                  MANGO
                </span>
              </a>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
                Freshly squeezed Alphonso mango juice crafted daily for moments that deserve real
                sunshine.
              </p>

              {/* Editorial Newsletter */}
              <form onSubmit={handleSubscribe} className="mt-8 max-w-sm">
                <label htmlFor="mango-newsletter" className="sr-only">
                  Email address for harvest updates
                </label>
                <div className="flex items-center rounded-full border border-cream/20 bg-cream/5 p-1.5 focus-within:border-mango-yellow">
                  <input
                    id="mango-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (subscribed) setSubscribed(false)
                    }}
                    placeholder="Join our harvest list..."
                    className="w-full bg-transparent px-4 py-2 text-sm text-cream placeholder:text-cream/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-mango-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-forest transition-colors hover:bg-mango-orange hover:text-cream"
                  >
                    {subscribed ? (
                      <span className="inline-flex items-center gap-1">
                        <Check className="h-3.5 w-3.5" /> Joined
                      </span>
                    ) : (
                      'Join'
                    )}
                  </button>
                </div>
              </form>
            </ScrollReveal>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <ScrollReveal delay={200}>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-mango-yellow">
                Navigation
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm text-cream/80">
                <li>
                  <a href="#hero" className="transition-colors hover:text-mango-yellow">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#products" className="transition-colors hover:text-mango-yellow">
                    Our Juice
                  </a>
                </li>
                <li>
                  <a href="#ingredients" className="transition-colors hover:text-mango-yellow">
                    Ingredients
                  </a>
                </li>
                <li>
                  <a href="#immersive" className="transition-colors hover:text-mango-yellow">
                    Sunshine Experience
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-mango-yellow">
                    Our Story
                  </a>
                </li>
              </ul>
            </ScrollReveal>
          </div>

          {/* Contact & Instagram Column */}
          <div className="lg:col-span-4">
            <ScrollReveal delay={250}>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-mango-yellow">
                Contact &amp; Social
              </h3>
              <ul className="mt-6 space-y-4 text-sm text-cream/80">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 transition-colors hover:text-mango-yellow"
                  >
                    <Instagram className="h-4 w-4 text-mango-yellow" />
                    <span>@mango.sunshine</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@drinkmango.co"
                    className="inline-flex items-center gap-3 transition-colors hover:text-mango-yellow"
                  >
                    <Mail className="h-4 w-4 text-mango-yellow" />
                    <span>hello@drinkmango.co</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+6281234567890"
                    className="inline-flex items-center gap-3 transition-colors hover:text-mango-yellow"
                  >
                    <Phone className="h-4 w-4 text-mango-yellow" />
                    <span>+62 812 3456 7890</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-3 text-cream/70">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mango-yellow" />
                  <span>Senopati Flagship Bar, Jakarta &amp; Canggu, Bali</span>
                </li>
              </ul>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/55 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} MANGO. All rights reserved.</p>
          <p className="font-serif text-sm italic text-cream/65">
            Freshly squeezed happiness in every drop.
          </p>
        </div>
      </div>
    </footer>
  )
}
