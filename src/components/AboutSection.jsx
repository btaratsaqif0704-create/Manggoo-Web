import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import aboutEditorialImg from '../assets/about-editorial.jpg'
import ScrollReveal from './ScrollReveal'

export default function AboutSection() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  })

  const imageScale = useTransform(smooth, [0, 0.5, 1], [shouldReduceMotion ? 1 : 1.07, 1, shouldReduceMotion ? 1 : 1.04])

  return (
    <section id="about" ref={sectionRef} className="bg-cream py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Split Screen Left: Editorial Image */}
        <div className="lg:col-span-6">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-cream-soft shadow-[0_32px_70px_-24px_rgba(20,43,30,0.16)]">
              <motion.img
                style={{ scale: imageScale }}
                src={aboutEditorialImg}
                alt="Freshly crafted mango juice glass beside ripe whole mangoes"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-cream/90 p-5 backdrop-blur-md">
                <p className="font-serif text-lg italic text-mango-orange">Crafted with Care</p>
                <p className="mt-0.5 text-sm font-semibold text-forest">
                  Small-batch cold pressing every morning at dawn.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Split Screen Right: Brand Manifesto */}
        <div className="lg:col-span-6">
          <ScrollReveal>
            <p className="mb-3 font-serif text-xl italic text-mango-orange">Our Philosophy</p>
            <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-forest sm:text-6xl">
              MORE THAN
              <br />
              JUST A JUICE.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={220}>
            <p className="mt-8 text-lg leading-relaxed text-forest-muted sm:text-xl">
              We believe that every glass of mango juice should bring a little sunshine into your
              day. Made with fresh mangoes, crafted with care, and served with happiness.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={290}>
            <div className="mt-10 grid grid-cols-3 gap-6 border-y border-forest/10 py-7">
              <div>
                <p className="font-display text-3xl font-extrabold text-forest">48h</p>
                <p className="mt-1 text-xs font-medium text-forest-muted">Orchard to Glass</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-forest">0%</p>
                <p className="mt-1 text-xs font-medium text-forest-muted">Preservatives</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-mango-orange">100%</p>
                <p className="mt-1 text-xs font-medium text-forest-muted">Pure Happiness</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={340}>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#footer"
                className="inline-flex items-center gap-2.5 rounded-full bg-mango-yellow px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-forest transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:bg-mango-orange hover:text-cream"
              >
                <span>Connect With Us</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="text-sm font-medium text-forest-muted">
                Served chilled across Jakarta &amp; Bali
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
