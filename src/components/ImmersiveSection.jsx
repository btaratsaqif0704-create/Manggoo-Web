import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import heroMangoGlassImg from '../assets/hero-mango-glass.jpg'
import ingredientAlphonsoImg from '../assets/ingredient-alphonso.jpg'
import ScrollReveal from './ScrollReveal'

export default function ImmersiveSection() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    mass: 0.45,
  })

  // Multi-depth parallax motions
  const headlineX = useTransform(smooth, [0, 1], [shouldReduceMotion ? 0 : -35, shouldReduceMotion ? 0 : 35])
  const mangoLeftY = useTransform(smooth, [0, 1], [shouldReduceMotion ? 0 : 120, shouldReduceMotion ? 0 : -110])
  const mangoLeftRotate = useTransform(smooth, [0, 1], [shouldReduceMotion ? 0 : -10, shouldReduceMotion ? 0 : 12])
  const glassRightY = useTransform(smooth, [0, 1], [shouldReduceMotion ? 0 : -90, shouldReduceMotion ? 0 : 95])
  const waveShift = useTransform(smooth, [0, 1], [shouldReduceMotion ? 0 : -60, shouldReduceMotion ? 0 : 60])

  return (
    <section
      id="immersive"
      ref={sectionRef}
      className="relative overflow-hidden bg-mango-yellow py-36 text-forest lg:py-48"
    >
      {/* Top Organic Liquid Transition Wave */}
      <motion.div
        style={{ x: waveShift }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-1 left-[-8%] right-[-8%] z-10"
      >
        <svg viewBox="0 0 1440 110" className="h-14 w-full sm:h-24" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,36 C1220,96 1020,12 740,56 C460,100 220,16 0,66 Z"
            fill="#FAF2E1"
          />
        </svg>
      </motion.div>

      {/* Large Organic Liquid Splash Silhouette in Background */}
      <motion.svg
        style={{ x: waveShift }}
        viewBox="0 0 1200 600"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-[115%] w-[115%] opacity-30"
      >
        <path
          d="M120 330C180 180 350 90 540 120C710 146 780 60 950 110C1110 158 1160 320 1050 430C940 540 720 490 560 520C380 554 58 485 120 330Z"
          fill="#FF6B00"
        />
      </motion.svg>

      {/* Multi-Plane Parallax Floating Visuals */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Floating Alphonso Mango Parallax Card */}
          <motion.div
            style={{ y: mangoLeftY, rotate: mangoLeftRotate }}
            className="hidden lg:col-span-3 lg:block"
          >
            <div className="overflow-hidden rounded-[2rem] border-4 border-cream/70 bg-cream shadow-2xl">
              <img
                src={ingredientAlphonsoImg}
                alt="Freshly sliced ripe Alphonso mangoes"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Center Campaign Statement */}
          <motion.div
            style={{ x: headlineX }}
            className="text-center lg:col-span-6"
          >
            <ScrollReveal>
              <span className="inline-block rounded-full border border-forest/20 bg-cream/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-forest backdrop-blur-sm">
                The Campaign Experience
              </span>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <h2 className="mt-7 font-display text-[clamp(3.1rem,7.2vw,6.2rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-forest">
                ONE SIP.
                <span className="block font-serif font-normal italic text-cream drop-shadow-[0_2px_10px_rgba(20,43,30,0.18)]">
                  ENDLESS
                </span>
                SUNSHINE.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={260}>
              <p className="mx-auto mt-7 max-w-lg text-base font-medium leading-relaxed text-forest/85 sm:text-lg">
                Bright, velvety, and impossibly refreshing. One chilled pour transforms ordinary
                afternoons into coastal golden hour.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={320}>
              <div className="mt-9 flex justify-center">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2.5 rounded-full bg-forest px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-cream shadow-lg transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:bg-cream hover:text-forest"
                >
                  <span>Choose Your Bottle</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </div>
            </ScrollReveal>
          </motion.div>

          {/* Right Floating Glass Splash Parallax Card */}
          <motion.div style={{ y: glassRightY }} className="mx-auto w-64 sm:w-72 lg:col-span-3 lg:w-full">
            <div className="overflow-hidden rounded-[2rem] border-4 border-cream/70 bg-cream shadow-2xl">
              <img
                src={heroMangoGlassImg}
                alt="Refreshing mango juice splash"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Organic Liquid Transition Wave */}
      <motion.div
        style={{ x: waveShift }}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 left-[-8%] right-[-8%] z-10"
      >
        <svg viewBox="0 0 1440 110" className="h-14 w-full sm:h-24" preserveAspectRatio="none">
          <path
            d="M0,55 C280,105 490,10 780,62 C1060,112 1260,24 1440,58 L1440,110 L0,110 Z"
            fill="#FFF9EE"
          />
        </svg>
      </motion.div>
    </section>
  )
}
