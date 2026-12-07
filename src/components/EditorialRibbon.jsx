const ITEMS = [
  '100% ALPHONSO MANGO',
  'COLD-PRESSED DAILY',
  'ZERO ARTIFICIAL COLORING',
  'SUN-RIPENED HARVEST',
  'PURE SUNSHINE IN EVERY DROP',
]

export default function EditorialRibbon() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-forest/10 bg-mango-yellow py-3.5 text-forest"
    >
      <div className="animate-marquee flex items-center gap-10">
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-xs font-extrabold tracking-[0.22em] sm:text-sm">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-forest/70" />
          </div>
        ))}
      </div>
    </div>
  )
}
