import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { product } from './data'

type Cart = {
  quantity: number
  add: (quantity?: number) => void
  setQuantity: (quantity: number) => void
  remove: () => void
  subtotal: number | null
}

const CartContext = createContext<Cart | null>(null)
const storageKey = 'vana-demo-cart'

function readQuantity() {
  try {
    const saved = window.localStorage.getItem(storageKey)
    const quantity = saved ? Number(JSON.parse(saved)) : 0
    return Number.isInteger(quantity) && quantity > 0 ? quantity : 0
  } catch (error) {
    console.error('Unable to restore the saved demo cart.', error)
    return 0
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantity, setQuantityState] = useState(readQuantity)

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(quantity))
    } catch (error) {
      console.error('Unable to save the demo cart.', error)
    }
  }, [quantity])

  const value = useMemo<Cart>(
    () => ({
      quantity,
      add: (amount = 1) =>
        setQuantityState((current) => current + Math.max(1, amount)),
      setQuantity: (amount) =>
        setQuantityState(Number.isInteger(amount) ? Math.max(0, amount) : 0),
      remove: () => setQuantityState(0),
      subtotal: product.price === null ? null : quantity * product.price,
    }),
    [quantity],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
