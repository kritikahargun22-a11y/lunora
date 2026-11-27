import { useStore } from '../context/StoreContext'
import { UPI_ID } from '../data/config'

export default function OrderSuccess({ id }) {
  const { orders } = useStore()
  const o = orders.find((x) => x.id === id)

  if (!o)
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-5xl">Order not found</h1>
        <a href="#/shop" className="mt-8 inline-block border-b border-current pb-1 text-xs uppercase tracking-[0.16em]">
          Back to shop
        </a>
      </section>
    )

  return (
    <section className="mx-auto max-w-2xl px-5 py-14 md:py-24">
      <span className="mb-4 block text-xs uppercase tracking-[0.2em] text-terra">Thank you ✦</span>
      <h1 className="text-5xl md:text-6xl">Order placed.</h1>
      <p className="mt-4 text-mute">
        Order <span className="font-medium text-espresso">#{o.id}</span> is confirmed. We'll start making it with care.
      </p>

      {o.payment === 'UPI' && (
        <div className="mt-8 rounded-2xl border border-terra/40 bg-white p-6">
          <p className="font-medium">Complete your payment</p>
          <p className="mt-1 text-mute">
            Pay <span className="text-espresso">₹{o.total}</span> to UPI ID{' '}
            <span className="font-medium text-espresso">{UPI_ID}</span> and mention order #{o.id}.
          </p>
        </div>
      )}
      {o.payment === 'COD' && (
        <p className="mt-8 rounded-2xl bg-white p-6 text-mute">
          Pay <span className="text-espresso">₹{o.total}</span> in cash when your order arrives.
        </p>
      )}

      <div className="mt-8 rounded-2xl bg-beige p-6 md:p-8">
        <ul className="m-0 list-none space-y-2 p-0 text-[15px]">
          {o.items.map((i) => (
            <li key={i.id} className="flex justify-between gap-4">
              <span>{i.name} × {i.qty}</span>
              <span>₹{i.price * i.qty}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-1 border-t border-espresso/15 pt-4 text-[15px]">
          <div className="flex justify-between"><span>Shipping</span><span>{o.shipping ? `₹${o.shipping}` : 'Free'}</span></div>
          <div className="flex justify-between font-serif text-2xl"><span>Total</span><span>₹{o.total}</span></div>
        </div>
        <p className="mt-5 text-sm text-mute">
          Delivering to {o.customer.name}, {o.customer.address}, {o.customer.city}, {o.customer.state} – {o.customer.pincode}
        </p>
      </div>

      <a href="#/shop" className="mt-8 inline-flex min-h-12 items-center rounded-full border border-espresso px-8 text-xs uppercase tracking-[0.16em] transition hover:bg-espresso hover:text-ivory">
        Continue shopping
      </a>
    </section>
  )
}