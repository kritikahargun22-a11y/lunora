import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { products as fallbackProducts } from '../data/products'

const StoreContext = createContext(null)
export const useStore = () => useContext(StoreContext)

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('lunora-cart', []))
  const [wish, setWish] = useState(() => load('lunora-wish', []))
  const [orders, setOrders] = useState(() => load('lunora-orders', []))
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')

  useEffect(() => localStorage.setItem('lunora-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('lunora-wish', JSON.stringify(wish)), [wish])
  useEffect(() => localStorage.setItem('lunora-orders', JSON.stringify(orders)), [orders])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(t)
  }, [toast])

  // Products Supabase se; error aaye to purani local list chalegi
  useEffect(() => {
    let alive = true
    supabase
      .from('products')
      .select('*')
      .eq('active', true)
      .order('id')
      .then(({ data, error }) => {
        if (!alive) return
        if (error || !data) {
          console.error(error)
          setProducts(fallbackProducts)
        } else {
          setProducts(data.map((p) => ({ ...p, isNew: p.is_new })))
        }
        setLoading(false)
      })
    return () => { alive = false }
  }, [])

  const addToCart = (p) => {
    setCart((c) => {
      const hit = c.find((i) => i.id === p.id)
      return hit ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i)) : [...c, { id: p.id, qty: 1 }]
    })
    setToast(`${p.name} added to your bag`)
  }
  const changeQty = (id, delta) =>
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0))
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id))
  const clearCart = () => setCart([])
  const toggleWish = (p) => {
    setWish((w) => (w.includes(p.id) ? w.filter((x) => x !== p.id) : [...w, p.id]))
    setToast(wish.includes(p.id) ? 'Removed from wishlist' : 'Saved to wishlist')
  }

  const placeOrder = async (data) => {
    const id = 'LN' + Date.now().toString().slice(-7)
    const { error } = await supabase.from('orders').insert({
      id,
      customer: data.customer,
      items: data.items,
      subtotal: data.subtotal,
      shipping: data.shipping,
      total: data.total,
      payment: data.payment,
      status: 'Placed',
    })
    if (error) throw error

    const order = { id, ...data, status: 'Placed', date: new Date().toISOString() }
    setOrders((o) => [order, ...o])
    setCart([])
    return id
  }

  const cartCount = cart.reduce((n, i) => n + i.qty, 0)

  return (
    <StoreContext.Provider
      value={{
        products, loading, cart, wish, orders, cartCount,
        addToCart, changeQty, removeFromCart, clearCart, toggleWish, placeOrder, toast,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}