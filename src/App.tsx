import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { CartProvider, useCart } from './CartContext'
import { CartDrawer, DemoNote, Footer, Header } from './components'
import { AboutPage, CheckoutPage, ContactPage, HomePage, ProductPage } from './pages'
import './App.css'

function Storefront() {
  const [cartOpen, setCartOpen] = useState(false)
  const { add } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const closeCart = useCallback(() => setCartOpen(false), [])

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Vana — Rasnadi Modak Leha | Ayurvedic care for joints',
      '/product': 'Rasnadi Modak Leha — Vana',
      '/about': 'Our story — Vana',
      '/contact': 'Contact — Vana',
      '/checkout': 'Checkout — Vana',
    }
    document.title = titles[location.pathname] ?? titles['/']
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.hash, location.pathname])

  function addToBag(quantity = 1) {
    add(quantity)
    setCartOpen(true)
  }

  function buyNow(quantity = 1) {
    add(quantity)
    setCartOpen(false)
    navigate('/checkout')
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header onOpenCart={() => setCartOpen(true)} />
      <div id="main-content">
        <Routes>
          <Route path="/" element={<HomePage onAdd={() => addToBag()} />} />
          <Route path="/product" element={<ProductPage onAdd={addToBag} onBuyNow={buyNow} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <DemoNote />
      <Footer />
      <CartDrawer open={cartOpen} onClose={closeCart} />
    </>
  )
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Storefront />
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
