import { Hand, Sparkles, Pencil, Package } from 'lucide-react'
import Reveal from './Reveal'

const items = [
  { Icon: Hand, title: 'HANDMADE', text: 'Every piece is carefully crafted by hand.' },
  { Icon: Sparkles, title: 'UNIQUE', text: 'Small variations make every piece special.' },
  { Icon: Pencil, title: 'PERSONAL', text: 'Selected products can be customised.' },
  { Icon: Package, title: 'CAREFULLY PACKED', text: 'Every order is packed with attention and care.' },
]

export default function Why() {
  return (
    <section className="bg-beige py-12 md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-8 px-5 md:grid-cols-4 md:gap-8 md:px-10">
        {items.map(({ Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.07}>
            <Icon size={34} strokeWidth={1.2} className="mb-3.5 text-terra" />
            <h3 className="mb-1.5 font-sans text-[13px] font-medium tracking-[0.18em]">{title}</h3>
            <p className="max-w-[26ch] text-[15px] text-mute">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}