import { useState } from 'react'
import { useStore } from '../context/StoreContext'
import { products } from '../data/products'
import { calcShipping } from '../data/config'
import Art from '../components/Art'

const inputCls =
  'min-h-12 w-full rounded-xl border bg-white px-4 outline-none transition focus:border-espresso'

function Field({ value, onChange, error, placeholder, type = 'text', className = '' }) {
  return (
    <div className={className}>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={placeholder}
        aria-invalid={!!error}
        className={`${inputCls} ${error ? 'border-terra' : 'border-espresso/25'}`}
      />
      {error && <p role="alert" className="mt-1 pl-2 text-xs text-terra">{error}</p>}
    </div>
  )
}

export default function Checkout() {
  const { cart, placeOrder } = useStore()
  const [f, setF] = useState({
    name: '', phone: '', email: '', address: '', city: '', state: '', pincode: '', payment: 'COD',
  })
  const [err, setErr] = useState({})
  const [busy, setBusy] = useState(false)
  const [fail, setFail] = useState('')
  const set = (k) => (e) => setF((prev) => ({ ...prev, [k]: e.target.value }))

  const rows = cart
    .map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty }))
    .filter((r) => r.id)
  const subtotal = rows.reduce((s, r) => s + r.price * r.qty, 0)
  const shipping = calcShipping(subtotal)
  const total = subtotal + shipping

  if (!rows.length)
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-5xl">Checkout</h1>
        <p className="mb-8 mt-4 text-mute">Your bag is empty.</p>
        <a href="#/shop" className="inline-flex min-h-12 items-center rounded-full bg-espresso px-8 text-xs uppercase tracking-[0.16em] text-ivory">
          Continue shopping
        </a>
      </section>
    )

  const validate = () => {
    const e = {}
    if (!f.name.trim()) e.name = 'Enter your name'
    if (!/^[6-9]\d{9}$/.test(f.phone.trim())) e.phone = 'Enter a valid 10-digit mobile number'
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Enter a valid email'
    if (!f.address.trim()) e.address = 'Enter your address'
    if (!f.city.trim()) e.city = 'Enter your city'
    if (!f.state.trim()) e.state = 'Enter your state'
    if (!/^\d{6}$/.test(f.pincode.trim())) e.pincode = 'Enter a 6-digit pincode'
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate()
    setErr(e)
    if (Object.keys(e).length) return

    setBusy(true)
    setFail('')
    try {
      const id = await placeOrder({
        customer: { ...f },
        items: rows.map((r) => ({ id: r.id, name: r.name, price: r.price, qty: r.qty })),
        subtotal, shipping, total,
        payment: f.payment,
      })
      window.location.hash = `/order/${id}`
    } catch (error) {
      console.error(error)
      setFail('Could not place your order. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-20">
      <h1 className="mb-8 text-5xl md:mb-12 md:text-6xl">Checkout</h1>

      <form onSubmit={submit} noValidate className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14">
        <div>
          <h2 className="mb-4 text-2xl">Delivery details</h2>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <Field value={f.name} onChange={set('name')} error={err.name} placeholder="Full name" className="sm:col-span-2" />
            <Field value={f.phone} onChange={set('phone')} error={err.phone} placeholder="Mobile number" type="tel" />
            <Field value={f.email} onChange={set('email')} error={err.email} placeholder="Email (optional)" type="email" />
            <Field value={f.address} onChange={set('address')} error={err.address} placeholder="Address (house, street, area)" className="sm:col-span-2" />
            <Field value={f.city} onChange={set('city')} error={err.city} placeholder="City" />
            <Field value={f.state} onChange={set('state')} error={err.state} placeholder="State" />
            <Field value={f.pincode} onChange={set('pincode')} error={err.pincode} placeholder="Pincode" className="sm:col-span-2" />
          </div>

          <h2 className="mb-4 mt-10 text-2xl">Payment</h2>
          <div className="grid gap-3">
            {[
              ['COD', 'Cash on Delivery', 'Pay when your order arrives.'],
              ['UPI', 'UPI', 'Pay to our UPI ID after placing the order.'],
            ].map(([key, label, text]) => (
              <label
                key={key}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-4 transition ${
                  f.payment === key ? 'border-espresso' : 'border-espresso/20'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={f.payment === key}
                  onChange={() => setF((prev) => ({ ...prev, payment: key }))}
                  className="mt-1 accent-[#b9684b]"
                />
                <span>
                  <span className="block font-medium">{label}</span>
                  <span className="text-sm text-mute">{text}</span>
                </span>
              </label>
            ))}
          </div>
        </div>

        <aside className="h-fit rounded-2xl bg-beige p-6 md:sticky md:top-24 md:p-8">
          <h2 className="mb-5 text-2xl">Order summary</h2>
          <ul className="m-0 list-none space-y-4 p-0">
            {rows.map((r) => (
              <li key={r.id} className="flex items-center gap-3">
                <div className="relative isolate h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                  <Art kind={r.cat} img={r.img} alt={r.name} />
                </div>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="truncate font-medium">{r.name}</p>
                  <p className="text-mute">Qty {r.qty}</p>
                </div>
                <p className="text-sm">₹{r.price * r.qty}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2 border-t border-espresso/15 pt-5 text-[15px]">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping ? `₹${shipping}` : 'Free'}</span></div>
            <div className="flex justify-between pt-2 font-serif text-2xl"><span>Total</span><span>₹{total}</span></div>
          </div>

          {fail && <p role="alert" className="mt-4 text-sm text-terra">{fail}</p>}
          <button
            disabled={busy}
            className="mt-6 min-h-12 w-full rounded-full border border-espresso bg-espresso text-xs uppercase tracking-[0.16em] text-ivory transition hover:bg-transparent hover:text-espresso disabled:opacity-60"
          >
            {busy ? 'Placing order…' : 'Place order'}
          </button>
        </aside>
      </form>
    </section>
  )
}