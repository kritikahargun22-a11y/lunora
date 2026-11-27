import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const STATUSES = ['Placed', 'Confirmed', 'Making', 'Shipped', 'Delivered', 'Cancelled']
const inputCls = 'min-h-12 w-full rounded-xl border border-espresso/25 bg-white px-4 outline-none focus:border-espresso'

export default function Admin() {
  const [session, setSession] = useState(null)
  const [ready, setReady] = useState(false)
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [msg, setMsg] = useState('')
  const [orders, setOrders] = useState([])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  const load = async () => {
    const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
    if (error) setMsg(error.message)
    else setOrders(data)
  }

  useEffect(() => {
    if (session) load()
  }, [session])

  const login = async (e) => {
    e.preventDefault()
    setMsg('')
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass })
    if (error) setMsg('Wrong email or password.')
  }

  const setStatus = async (id, status) => {
    const { error } = await supabase.from('orders').update({ status }).eq('id', id)
    if (error) return setMsg(error.message)
    setOrders((o) => o.map((x) => (x.id === id ? { ...x, status } : x)))
  }

  if (!ready) return null

  if (!session)
    return (
      <section className="mx-auto max-w-md px-5 py-20">
        <h1 className="mb-8 text-5xl">Admin</h1>
        <form onSubmit={login} className="grid gap-4">
          <input className={inputCls} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className={inputCls} type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} />
          {msg && <p role="alert" className="text-sm text-terra">{msg}</p>}
          <button className="min-h-12 rounded-full bg-espresso text-xs uppercase tracking-[0.16em] text-ivory">Sign in</button>
        </form>
      </section>
    )

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 md:px-10 md:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-5xl">Orders</h1>
        <div className="flex gap-3">
          <button onClick={load} className="rounded-full border border-espresso/25 px-5 py-2 text-sm hover:border-espresso">Refresh</button>
          <button onClick={() => supabase.auth.signOut()} className="rounded-full border border-espresso/25 px-5 py-2 text-sm hover:border-espresso">Sign out</button>
        </div>
      </div>

      {msg && <p role="alert" className="mb-4 text-sm text-terra">{msg}</p>}
      {!orders.length && <p className="text-mute">No orders yet.</p>}

      <ul className="m-0 grid list-none gap-4 p-0">
        {orders.map((o) => (
          <li key={o.id} className="rounded-2xl bg-white p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium">#{o.id} · ₹{o.total} · {o.payment}</p>
                <p className="text-sm text-mute">{new Date(o.created_at).toLocaleString('en-IN')}</p>
              </div>
              <select
                value={o.status}
                onChange={(e) => setStatus(o.id, e.target.value)}
                aria-label="Order status"
                className="rounded-full border border-espresso/25 bg-ivory px-4 py-2 text-sm"
              >
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            <ul className="m-0 mt-4 list-none space-y-1 p-0 text-[15px]">
              {o.items.map((i) => (
                <li key={i.id}>{i.name} × {i.qty}</li>
              ))}
            </ul>

            <p className="mt-4 border-t border-espresso/10 pt-4 text-sm text-mute">
              {o.customer.name} · {o.customer.phone}
              {o.customer.email ? ` · ${o.customer.email}` : ''}<br />
              {o.customer.address}, {o.customer.city}, {o.customer.state} – {o.customer.pincode}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}