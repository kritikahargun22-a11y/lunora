import SectionHead from './SectionHead'
import Reveal from './Reveal'
import Art from './Art'

const items = [
  { title: 'Resin', text: 'Elegant pieces with a personal touch.', cta: 'Shop resin', href: '#/shop/resin', kind: 'resin' },
  { title: 'Concrete', text: 'Minimal forms, handmade character.', cta: 'Shop concrete', href: '#/shop/concrete', kind: 'concrete' },
  { title: 'Crochet', text: 'Soft stitches, thoughtful details.', cta: 'Shop crochet', href: '#/shop/crochet', kind: 'crochet' },
  { title: 'More Handmade', text: 'New ideas, always taking shape.', cta: 'Explore more', href: '#/shop', kind: 'decor' },
]

export default function Collections() {
  return (
    <section id="collections" className="bg-beige py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead
          title="Explore the Studio"
          sub="Discover handmade pieces created across textures, materials and little moments of creativity."
        />
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-5">
          {items.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className={i % 2 ? 'md:mt-9' : ''}>
              <a href={c.href} className="group relative isolate flex aspect-[3/4.1] items-end overflow-hidden rounded-2xl text-white">
                <Art kind={c.kind} className="transition-transform duration-[1100ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#281a14]/75 to-transparent to-60%" />
                <div className="relative p-4 md:p-6">
                  <h3 className="text-2xl md:text-4xl">{c.title}</h3>
                  <p className="mb-3 mt-1 text-[13px] opacity-90 md:text-sm">{c.text}</p>
                  <span className="border-b border-white/60 pb-0.5 text-[11px] uppercase tracking-[0.16em]">{c.cta} →</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}