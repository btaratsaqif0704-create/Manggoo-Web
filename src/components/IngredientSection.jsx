import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Clock, Droplets, Leaf, Sun } from 'lucide-react'
import ingredientAlphonsoImg from '../assets/ingredient-alphonso.jpg'
import ScrollReveal from './ScrollReveal'

const PILLARS = [
  {
    icon: Sun,
    title: 'Fresh Alphonso Mango',
    description:
      'Harvested at peak golden sweetness from coastal Ratnagiri orchards—prized for rich saffron aroma and zero fibrous stringiness.',
  },
  {
    icon: Leaf,
    title: 'Natural Ingredients',
    description:
      'Only real sun-ripened fruit pulp, mountain spring water, and crisp botanical accents. Nothing artificial, ever.',
  },
  {
    icon: Droplets,
    title: 'No Artificial Coloring',
    description:
      'Its luminous amber glow comes exclusively from natural beta-carotene packed inside every tree-ripened Alphonso.',
  },
  {
    icon: Clock,
    title: 'Freshly Prepared',
    description:
      'Cold-pressed at 4°C in small morning batches and sealed immediately to lock in orchard-fresh vitality.',
  },
]

export default function IngredientSection() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  })

  const photoY = useTransform(smoothProgress, [0, 1], [shouldReduceMotion ? 0 : 45, shouldReduceMotion ? 0 : -45])
  const floatingLiquidY = useTransform(smoothProgress, [0, 1], [shouldReduceMotion ? 0 : -60, shouldReduceMotion ? 0 : 60])
  const floatingCubeY = useTransform(smoothProgress, [0, 1], [shouldReduceMotion ? 0 : 75, shouldReduceMotion ? 0 : -75])

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      className="relative overflow-hidden bg-cream-soft py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left: Parallax Macro Mango Visual + Organic Liquid Illustration */}
        <div className="relative lg:col-span-6">
          {/* Decorative Liquid Juice Illustration Layer (Parallax) */}
          <motion.svg
            style={{ y: floatingLiquidY }}
            viewBox="0 0 360 360"
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-10 z-0 h-56 w-56 text-mango-yellow/70 sm:h-72 sm:w-72"
          >
            <path
              d="M174 28C238 22 308 72 325 142C342 212 296 294 226 320C156 346 68 310 38 242C8 174 36 86 98 48C122 33 148 30 174 28Z"
              fill="currentColor"
            />
          </motion.svg>

          <ScrollReveal>
            <motion.div
              style={{ y: photoY }}
              className="relative z-10 overflow-hidden rounded-[2.5rem] border border-forest/10 bg-cream shadow-[0_32px_70px_-20px_rgba(20,43,30,0.14)]"
            >
              <img
                src={ingredientAlphonsoImg}
                alt="Freshly scored Alphonso mangoes with golden puree and mango leaf"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </motion.div>
          </ScrollReveal>

          {/* Floating Parallax Puree Splash Badge */}
          <motion.div
            style={{ y: floatingCubeY }}
            className="absolute -bottom-5 right-4 z-20 rounded-2xl border border-forest/10 bg-cream/95 px-6 py-4 shadow-xl backdrop-blur-md sm:right-8"
          >
            <p className="font-serif text-lg italic text-mango-orange">Single-Origin Grade A</p>
            <p className="font-display text-2xl font-extrabold text-forest">
              3+ Whole Mangoes / Bottle
            </p>
          </motion.div>
        </div>

        {/* Right: Editorial Ingredient Pillars */}
        <div className="lg:col-span-6">
          <ScrollReveal>
            <p className="mb-3 font-serif text-xl italic text-mango-orange">Pure Provenance</p>
            <h2 className="font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.03em] text-forest sm:text-6xl">
              NATURE DOES
              <br />
              IT BETTER.
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <ScrollReveal key={pillar.title} staggerIndex={index} staggerStep={95}>
                  <div className="group h-full rounded-3xl border border-forest/10 bg-cream/80 p-6 transition-all duration-500 ease-editorial hover:-translate-y-1 hover:border-mango-orange/40 hover:bg-cream">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mango-yellow/40 text-forest transition-colors duration-300 group-hover:bg-mango-orange group-hover:text-cream">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-extrabold tracking-tight text-forest">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-forest-muted">
                      {pillar.description}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
