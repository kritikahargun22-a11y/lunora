import { Minus, Plus, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { products } from '../data/products'

import Art from '../components/Art'

export default function Cart() {
  const { cart, changeQty, removeFromCart, clearCart } = useStore()

  const rows = cart
    .map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty }))
    .filter((r) => r.id)
  const total = rows.reduce((s, r) => s + r.price * r.qty, 0)

 

  if (!rows.length)
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-5xl">Your Bag</h1>
        <p className="mb-8 mt-4 text-mute">Your bag is empty for now.</p>
        <a href="#/shop" className="inline-flex min-h-12 items-center rounded-full bg-espresso px-8 text-xs uppercase tracking-[0.16em] text-ivory">
          Continue shopping
        </a>
      </section>
    )

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 md:px-10 md:py-20">
      <h1 className="mb-8 text-5xl md:text-6xl">Your Bag</h1>

      <ul className="m-0 list-none divide-y divide-espresso/10 p-0">
        {rows.map((r) => (
          <li key={r.id} className="flex items-center gap-4 py-5">
            <div className="relative isolate h-20 w-20 shrink-0 overflow-hidden rounded-xl md:h-24 md:w-24">
              <Art kind={r.cat} img={r.img} alt={r.name} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-sans text-[15px] font-medium">{r.name}</h3>
              <p className="text-sm text-mute">₹{r.price}</p>
              <div className="mt-2 inline-flex items-center rounded-full border border-espresso/25">
                <button aria-label="Decrease" onClick={() => changeQty(r.id, -1)} className="grid h-9 w-9 place-items-center"><Minus size={15} /></button>
                <span className="w-6 text-center text-sm">{r.qty}</span>
                <button aria-label="Increase" onClick={() => changeQty(r.id, 1)} className="grid h-9 w-9 place-items-center"><Plus size={15} /></button>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium">₹{r.price * r.qty}</p>
              <button aria-label="Remove" onClick={() => removeFromCart(r.id)} className="mt-2 grid h-9 w-9 place-items-center rounded-full text-mute hover:bg-beige">
                <X size={17} />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl bg-beige p-6 md:p-8">
        <div className="flex items-center justify-between text-lg">
          <span>Total</span>
          <span className="font-serif text-3xl">₹{total}</span>
        </div>
        <p className="mt-1 text-sm text-mute">Shipping is confirmed on WhatsApp.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
  href="#/checkout"
  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-espresso bg-espresso px-8 text-xs uppercase tracking-[0.16em] text-ivory transition hover:bg-transparent hover:text-espresso"
>
  Checkout
</a>
          <button onClick={clearCart} className="min-h-12 rounded-full border border-espresso/25 px-6 text-sm transition hover:border-espresso">
            Clear bag
          </button>
        </div>
      </div>
    </section>
  )
}