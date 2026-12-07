import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'

export default function BagDrawer({ open, onClose, items, onUpdateQty, onClear }) {
  const [ordered, setOrdered] = useState(false)

  const subtotal = items.reduce((sum, entry) => sum + entry.priceNumeric * entry.quantity, 0)

  const handleCheckout = () => {
    setOrdered(true)
    setTimeout(() => {
      onClear()
      setOrdered(false)
      onClose()
    }, 1800)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-forest/40 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Tasting Bag"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between bg-cream p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-forest/10 pb-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-mango-orange" />
                <h2 className="font-display text-2xl font-extrabold text-forest">Tasting Bag</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close tasting bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto py-6">
              {ordered ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-14 w-14 text-mango-orange" />
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-forest">
                    Sunshine Reserved!
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-forest-muted">
                    Your chilled bottles are queued for today&apos;s morning batch.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-xl font-bold text-forest">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-forest-muted">
                    Explore our cold-pressed Alphonso blends and add a bottle to your tasting bag.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-cream-soft/80 p-3.5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-16 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-display text-base font-extrabold text-forest">
                          {item.name}
                        </h3>
                        <p className="text-xs text-forest-muted">
                          {item.volume} • {item.price}
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-forest/15 text-forest hover:bg-forest hover:text-cream"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[20px] text-center text-sm font-bold text-forest">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-forest/15 text-forest hover:bg-forest hover:text-cream"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 0)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-forest/45 transition-colors hover:text-mango-orange"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !ordered && (
              <div className="border-t border-forest/10 pt-5">
                <div className="flex items-center justify-between text-base font-bold text-forest">
                  <span>Subtotal</span>
                  <span className="font-display text-2xl">${subtotal.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-5 w-full rounded-full bg-forest py-4 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-all duration-300 ease-editorial hover:bg-mango-orange"
                >
                  Reserve Chilled Delivery
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
