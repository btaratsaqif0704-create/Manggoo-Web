import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Plus, X } from 'lucide-react'

export default function ProductModal({ product, onClose, onAddToBag }) {
  useEffect(() => {
    if (!product) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest/45 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[2rem] bg-cream shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-forest shadow-sm transition-colors hover:bg-forest hover:text-cream"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Product Photo */}
            <div className="relative bg-cream-soft md:col-span-5">
              <img
                src={product.image}
                alt={product.name}
                className="h-72 w-full object-cover md:h-full"
              />
            </div>

            {/* Product Tasting Details */}
            <div className="flex flex-col justify-between p-7 sm:p-10 md:col-span-7">
              <div>
                <span className="inline-block rounded-full bg-mango-yellow/40 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-forest">
                  {product.badge}
                </span>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3
                    id="modal-product-title"
                    className="font-display text-3xl font-extrabold tracking-tight text-forest sm:text-4xl"
                  >
                    {product.name}
                  </h3>
                  <span className="font-display text-2xl font-extrabold text-mango-orange">
                    {product.price}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-forest-muted sm:text-base">
                  {product.story}
                </p>

                {/* Tasting Notes Grid */}
                <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-forest/10 bg-cream-soft/70 p-4">
                  {Object.entries(product.notes).map(([key, val]) => (
                    <div key={key}>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest/55">
                        {key}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-forest">{val}</p>
                    </div>
                  ))}
                </div>

                {/* Ingredients */}
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-forest/65">
                    Inside Every {product.volume} Bottle
                  </p>
                  <ul className="mt-3 space-y-2">
                    {product.ingredients.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-forest">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-mango-yellow/50 text-forest">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-forest/10 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(product)
                    onClose()
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-cream transition-all duration-300 ease-editorial hover:bg-mango-orange"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add to Tasting Bag — {product.price}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
