import productOriginalImg from '../assets/product-original.jpg'
import productSmoothieImg from '../assets/product-smoothie.jpg'
import productTropicalImg from '../assets/product-tropical.jpg'

export const PRODUCTS = [
  {
    id: 'mango-original',
    name: 'Mango Original',
    tagline: 'Single-Origin Alphonso',
    description:
      'Pure, cold-pressed golden Alphonso nectar bottled straight from peak-ripeness orchards with icy clarity.',
    price: '$6.50',
    priceNumeric: 6.5,
    volume: '330 ml',
    image: productOriginalImg,
    accentBg: 'group-hover:bg-[#FFF0CC]',
    badge: 'Signature Classic',
    notes: {
      sweetness: 'Naturally Rich',
      texture: 'Silky & Crisp',
      origin: 'Ratnagiri Coast',
      calories: '130 kcal',
    },
    ingredients: [
      '100% Fresh Alphonso Mango Pulp',
      'Filtered Mountain Spring Water',
      'Touch of Cold-Pressed Key Lime',
    ],
    story:
      'Three hand-selected Alphonso mangoes go into every single bottle. Cold-pressed within 12 hours of harvest so every golden drop tastes like biting into sun-warmed fruit.',
  },
  {
    id: 'mango-smoothie',
    name: 'Mango Smoothie',
    tagline: 'Velvet Whipped Puree',
    description:
      'Luxuriously thick Alphonso mango blended with fresh coconut cream and crowned with sweet diced fruit.',
    price: '$7.50',
    priceNumeric: 7.5,
    volume: '350 ml',
    image: productSmoothieImg,
    accentBg: 'group-hover:bg-[#FDEBC2]',
    badge: 'Crowd Favorite',
    notes: {
      sweetness: 'Creamy Balanced',
      texture: 'Velvety Thick',
      origin: 'Alphonso + Young Coconut',
      calories: '185 kcal',
    },
    ingredients: [
      '82% Crushed Alphonso Mango',
      '15% Organic Young Coconut Cream',
      '3% Garden Mint & Raw Agave',
    ],
    story:
      'Slow-whipped to preserve micro-fibers and natural fruit body without dairy or thickeners. Rich enough to spoon, smooth enough to sip all afternoon.',
  },
  {
    id: 'mango-tropical',
    name: 'Mango Tropical',
    tagline: 'Sunlit Island Fusion',
    description:
      'Layered saffron mango awakened by tangy wild passionfruit and bright golden pineapple over crushed ice.',
    price: '$7.00',
    priceNumeric: 7.0,
    volume: '350 ml',
    image: productTropicalImg,
    accentBg: 'group-hover:bg-[#FFE9B8]',
    badge: 'Limited Harvest',
    notes: {
      sweetness: 'Bright & Zesty',
      texture: 'Light & Sparkling',
      origin: 'Alphonso + Passionfruit',
      calories: '140 kcal',
    },
    ingredients: [
      '70% Cold-Pressed Alphonso Mango',
      '18% Golden Queen Pineapple',
      '12% Wild Passionfruit Nectar',
    ],
    story:
      'Designed for golden-hour heat. Vibrant passionfruit acidity lifts the honeyed depth of ripe mango into an electric, ultra-refreshing finish.',
  },
]
