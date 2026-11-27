import { useState } from 'react'
import Reveal from './Reveal'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setMsg('Please enter a valid email address.')
    setMsg('Welcome to Lunora. Your first studio update is on its way.')
    setEmail('')
  }

  return (
    <section className="bg-beige py-16 text-center md:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 md:px-10">
        <h2 className="text-4xl md:text-5xl">A Little Handmade Joy, Occasionally.</h2>
        <p className="mx-auto mt-3 max-w-md text-mute">
          Be the first to discover new creations, custom drops and special studio updates.
        </p>
        <form onSubmit={submit} noValidate className="mx-auto mt-8 flex max-w-lg flex-col gap-2.5 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            aria-label="Email address"
            className="min-h-[50px] min-w-0 flex-1 rounded-full border border-espresso/25 bg-ivory px-6 outline-none focus:border-espresso"
          />
          <button className="min-h-[50px] rounded-full border border-espresso bg-espresso px-8 text-xs uppercase tracking-[0.16em] text-ivory transition hover:bg-transparent hover:text-espresso">
            Join Lunora
          </button>
        </form>
        <p role="status" className="mt-3.5 min-h-6 text-sm text-terra">{msg}</p>
      </Reveal>
    </section>
  )
}