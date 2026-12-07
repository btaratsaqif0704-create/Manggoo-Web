import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, Sparkles } from 'lucide-react'
import heroMangoGlassImg from '../assets/hero-mango-glass.jpg'
import LiquidSplashCanvas from './LiquidSplashCanvas'

export default function HeroSection() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [burstCount, setBurstCount] = useState(0)

  // Continuous scroll-driven parallax layers
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  })

  const glassY = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : 70])
  const splashY = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : -55])
  const leafTopY = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : -95])
  const mangoSliceY = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : 105])
  const textY = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : 38])

  // Pointer-based micro parallax on hero stage
  const [pointer, setPointer] = useState({ x: 0, y: 0 })

  const handlePointerMove = (e) => {
    if (shouldReduceMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setPointer({ x: nx, y: ny })
  }

  const triggerSplash = () => {
    setBurstCount((c) => c + 1)
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream pt-28 pb-16 lg:pt-24 lg:pb-20"
    >
      {/* Subtle Sunlit Ambient Halo (Minimalist & Clean) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[10%] h-[540px] w-[540px] rounded-full bg-mango-yellow/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-12%] left-[-10%] h-[420px] w-[420px] rounded-full bg-mango-orange/10 blur-[100px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* Editorial Copy Column */}
        <motion.div
          style={{ y: textY }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.5, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-cream-soft/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest"
          >
            <Sparkles className="h-3.5 w-3.5 text-mango-orange" />
            <span>100% Cold-Pressed Alphonso</span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0.5, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3.3rem,7.2vw,6.4rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-forest"
          >
            TASTE THE
            <span className="block text-mango-orange">SUNSHINE.</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0.5, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.74, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md text-lg font-medium leading-relaxed text-forest-muted sm:text-xl"
          >
            Freshly squeezed happiness in every drop.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.5, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.74, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#products"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-forest px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-cream shadow-[0_14px_30px_rgba(20,43,30,0.18)] transition-all duration-500 ease-editorial hover:-translate-y-0.5 hover:bg-mango-orange hover:shadow-[0_18px_36px_rgba(255,107,0,0.28)]"
            >
              <span>EXPLORE OUR JUICE</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={triggerSplash}
              className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-cream px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-forest transition-all duration-300 hover:border-mango-orange hover:bg-mango-yellow/20"
            >
              <span>Splash Drop</span>
            </button>
          </motion.div>

          {/* Editorial Micro Stats */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.5, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid grid-cols-3 gap-6 border-t border-forest/10 pt-7 sm:gap-10"
          >
            <div>
              <p className="font-display text-2xl font-extrabold text-forest sm:text-3xl">100%</p>
              <p className="mt-1 text-xs font-medium text-forest-muted">Alphonso Fruit</p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-forest sm:text-3xl">0g</p>
              <p className="mt-1 text-xs font-medium text-forest-muted">Added Sugar</p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-forest sm:text-3xl">4°C</p>
              <p className="mt-1 text-xs font-medium text-forest-muted">Cold Pressed</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Centerpiece Hero Liquid Explosion Stage */}
        <div className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-6">
          <div className="relative flex h-[430px] w-full max-w-[560px] items-center justify-center sm:h-[540px] lg:h-[620px]">
            {/* Organic Morphing Liquid Backdrop Blob */}
            <motion.div
              style={{
                y: splashY,
                x: pointer.x * -18,
              }}
              aria-hidden="true"
              className="animate-liquid-morph absolute h-[74%] w-[74%] bg-gradient-to-br from-mango-yellow/80 via-mango-gold/55 to-mango-orange/45 blur-[2px]"
            />

            {/* Organic SVG Liquid Wave Arc behind the glass */}
            <motion.svg
              viewBox="0 0 500 500"
              aria-hidden="true"
              style={{
                y: splashY,
                x: pointer.x * -24,
              }}
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <motion.path
                d="M115,295 C75,235 90,155 155,122 C225,86 320,98 378,158 C430,212 426,304 375,355 C322,408 212,418 155,365 C135,347 128,315 115,295 Z"
                fill="none"
                stroke="#FF6B00"
                strokeOpacity="0.22"
                strokeWidth="2.5"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        d: [
                          'M115,295 C75,235 90,155 155,122 C225,86 320,98 378,158 C430,212 426,304 375,355 C322,408 212,418 155,365 C135,347 128,315 115,295 Z',
                          'M105,275 C82,202 118,130 184,110 C258,88 345,120 388,186 C428,248 402,332 344,370 C282,410 192,395 142,345 C122,324 116,308 105,275 Z',
                          'M115,295 C75,235 90,155 155,122 C225,86 320,98 378,158 C430,212 426,304 375,355 C322,408 212,418 155,365 C135,347 128,315 115,295 Z',
                        ],
                      }
                }
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.svg>

            {/* Gravity Liquid Droplets Physics Engine */}
            <LiquidSplashCanvas burstTrigger={burstCount} />

            {/* Floating Mango Leaf Parallax Accent (Top Left) */}
            <motion.div
              style={{
                y: leafTopY,
                x: pointer.x * 28,
              }}
              aria-hidden="true"
              className="animate-float-fruit pointer-events-none absolute left-[4%] top-[10%] z-20 w-20 sm:w-24"
            >
              <svg viewBox="0 0 120 80" fill="none" className="drop-shadow-md">
                <path
                  d="M12 58C22 22 68 6 110 14C94 48 56 70 12 58Z"
                  fill="#142B1E"
                />
                <path
                  d="M16 56C46 40 78 26 104 16"
                  stroke="#3E5E4D"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Floating Fresh Mango Wedge Parallax Accent (Bottom Right) */}
            <motion.div
              style={{
                y: mangoSliceY,
                x: pointer.x * 34,
              }}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[11%] right-[3%] z-20 w-24 sm:w-28"
            >
              <svg viewBox="0 0 120 120" fill="none" className="drop-shadow-lg">
                <path
                  d="M24 84C14 54 34 22 72 18C90 16 102 28 96 46C86 76 54 100 24 84Z"
                  fill="url(#mangoSliceGrad)"
                />
                <path
                  d="M32 76C28 56 44 34 72 28"
                  stroke="#FFF9EE"
                  strokeOpacity="0.45"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="mangoSliceGrad" x1="20" y1="20" x2="96" y2="90">
                    <stop stopColor="#FFC627" />
                    <stop offset="1" stopColor="#FF6B00" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Centerpiece Studio Photograph: Chilled Exploding Mango Glass */}
            <motion.button
              type="button"
              onClick={triggerSplash}
              aria-label="Chilled MANGO juice glass — click to trigger golden splash"
              style={{
                y: glassY,
                x: pointer.x * 14,
                rotate: pointer.x * 3,
              }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group relative z-10 h-[88%] w-[88%] cursor-pointer overflow-hidden rounded-[44%] focus:outline-none"
            >
              <img
                src={heroMangoGlassImg}
                alt="Cold glass of freshly squeezed Alphonso mango juice with organic liquid splash and mango slices"
                className="h-full w-full object-cover object-center mix-blend-multiply contrast-[1.03] saturate-[1.08]"
              />
              {/* Soft radial vignette so the warm cream backdrop blends invisibly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[44%]"
                style={{
                  boxShadow: 'inset 0 0 42px 26px #FFF9EE',
                }}
              />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
