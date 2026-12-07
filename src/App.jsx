import { useState } from 'react'
import AboutSection from './components/AboutSection'
import BagDrawer from './components/BagDrawer'
import EditorialRibbon from './components/EditorialRibbon'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import ImmersiveSection from './components/ImmersiveSection'
import IngredientSection from './components/IngredientSection'
import Navbar from './components/Navbar'
import ProductModal from './components/ProductModal'
import ProductSection from './components/ProductSection'

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [bagOpen, setBagOpen] = useState(false)
  const [bagItems, setBagItems] = useState([])

  const handleAddToBag = (product) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setBagOpen(true)
  }

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setBagItems((prev) => prev.filter((item) => item.id !== id))
      return
    }
    setBagItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    )
  }

  const totalCount = bagItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-cream text-forest">
      <Navbar bagCount={totalCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        <HeroSection />
        <EditorialRibbon />
        <ProductSection onExploreProduct={setSelectedProduct} />
        <IngredientSection />
        <ImmersiveSection />
        <AboutSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateQty}
        onClear={() => setBagItems([])}
      />
    </div>
  )
}
