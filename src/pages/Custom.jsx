import { useState } from 'react'
import { WA_NUMBER } from '../data/config'

const field =
  'min-h-12 w-full rounded-xl border border-espresso/25 bg-white px-4 outline-none transition focus:border-espresso'

export default function Custom() {
  const [f, setF] = useState({ name: '', phone: '', type: 'Resin', colours: '', text: '', details: '' })
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!f.name.trim() || !f.details.trim()) return setErr('Please add your name and idea.')
    setErr('')
    const text =
      `Hi Lunora! Custom order request:\n` +
      `Name: ${f.name}\nPhone: ${f.phone || '-'}\nCraft: ${f.type}\n` +
      `Colours: ${f.colours || '-'}\nName/Text on piece: ${f.text || '-'}\nIdea: ${f.details}`
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <section className="mx-auto max-w-2xl px-5 py-12 md:py-20">
      <span className="mb-4 block text-xs uppercase tracking-[0.2em] text-terra">Custom orders</span>
      <h1 className="text-5xl md:text-6xl">Made Just For You.</h1>
      <p className="mb-10 mt-4 text-mute">
        Tell us your idea: colours, names, designs or a gift. We'll reply with details and a price.
      </p>

      <form onSubmit={submit} noValidate className="grid gap-4">
        <input className={field} placeholder="Your name" value={f.name} onChange={set('name')} aria-label="Your name" />
        <input className={field} placeholder="Phone / WhatsApp (optional)" value={f.phone} onChange={set('phone')} aria-label="Phone" />
        <select className={field} value={f.type} onChange={set('type')} aria-label="Craft type">
          {['Resin', 'Concrete', 'Crochet', 'Gift set', 'Something else'].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <input className={field} placeholder="Preferred colours" value={f.colours} onChange={set('colours')} aria-label="Colours" />
        <input className={field} placeholder="Name or text on the piece (optional)" value={f.text} onChange={set('text')} aria-label="Name or text" />
        <textarea
          className={`${field} min-h-36 py-3`}
          placeholder="Tell us your idea"
          value={f.details}
          onChange={set('details')}
          aria-label="Your idea"
        />
        {err && <p role="alert" className="text-sm text-terra">{err}</p>}
        <button className="min-h-12 rounded-full border border-espresso bg-espresso px-8 text-xs uppercase tracking-[0.16em] text-ivory transition hover:bg-transparent hover:text-espresso">
          Send on WhatsApp
        </button>
      </form>
    </section>
  )
}