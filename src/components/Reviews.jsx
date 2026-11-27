import SectionHead from './SectionHead'
import Reveal from './Reveal'

// SAMPLE reviews: asli customer reviews aane par yahan replace karo
const reviews = [
  { text: 'Absolutely beautiful! You can really see the care that went into making it.', name: 'Sample review' },
  { text: 'Such a lovely handmade gift. The details were even better in person.', name: 'Sample review' },
  { text: 'Beautiful quality and beautifully packed. I loved it!', name: 'Sample review' },
]

export default function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 md:px-10 md:pb-28">
      <SectionHead title="Loved & Handmade" />
      <div className="grid gap-5 md:grid-cols-3">
        {reviews.map((r, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <figure className="m-0 h-full rounded-2xl bg-white px-7 py-8 md:p-9">
              <div className="mb-3.5 tracking-[0.2em] text-terra">★★★★★</div>
              <blockquote className="m-0 mb-5 font-serif text-[22px] leading-snug">“{r.text}”</blockquote>
              <figcaption className="text-[13px] text-mute">{r.name}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-[13px] text-mute">
        These are sample testimonials and can be swapped for real customer reviews.
      </p>
    </section>
  )
}