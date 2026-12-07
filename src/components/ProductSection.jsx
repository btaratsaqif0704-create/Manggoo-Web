import { ArrowUpRight } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import ScrollReveal from './ScrollReveal'

export default function ProductSection({ onExploreProduct }) {
  return (
    <section id="products" className="relative bg-cream py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:mb-24 md:flex-row md:items-end">
          <ScrollReveal>
            <p className="mb-3 font-serif text-xl italic text-mango-orange">
              The Golden Collection
            </p>
            <h2 className="font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.03em] text-forest sm:text-6xl">
              PURE MANGO.
              <br />
              PURE HAPPINESS.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={220} className="max-w-sm">
            <p className="text-base leading-relaxed text-forest-muted">
              Three distinct expressions of sun-ripened Alphonso mango. Bottled cold in small
              morning batches—never pasteurized, never diluted.
            </p>
          </ScrollReveal>
        </div>

        {/* 3-Column Editorial Product Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {PRODUCTS.map((product, index) => (
            <ScrollReveal key={product.id} staggerIndex={index} staggerStep={110}>
              <article
                onClick={() => onExploreProduct(product)}
                className={`group relative flex h-full cursor-pointer flex-col rounded-[2rem] border border-forest/10 bg-cream-soft/75 p-4 pb-7 transition-all duration-500 ease-editorial hover:-translate-y-2 hover:border-mango-orange/30 hover:shadow-[0_28px_60px_-15px_rgba(255,107,0,0.16)] ${product.accentBg}`}
              >
                {/* Large Editorial Image Frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] bg-cream">
                  <img
                    src={product.image}
                    alt={`${product.name} — ${product.tagline}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.06]"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur-sm">
                    {product.badge}
                  </div>
                </div>

                {/* Minimalist Editorial Copy */}
                <div className="mt-6 flex flex-1 flex-col justify-between px-2">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-forest transition-colors duration-300 group-hover:text-mango-orange">
                        {product.name}
                      </h3>
                      <span className="font-display text-xl font-bold text-forest">
                        {product.price}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-forest-muted">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-forest/10 pt-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-forest/60">
                      {product.volume} • Cold Pressed
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onExploreProduct(product)
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-cream transition-all duration-300 ease-editorial group-hover:bg-mango-orange"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
