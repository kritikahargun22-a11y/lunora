import Reveal from './Reveal'
import Art from './Art'

export default function CustomBanner() {
  return (
    <section className="bg-espresso text-ivory">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-[1.1fr_1fr] md:gap-16 md:px-10 md:py-24">
        <Reveal className="order-2 md:order-1">
          <h2 className="mb-5 text-4xl md:text-6xl">Made Just For You.</h2>
          <p className="mb-6 max-w-[44ch] text-[#dccdbf]">
            Have something special in mind? Tell us your idea and let’s turn it into something handmade.
          </p>
          <div className="mb-8 flex flex-wrap gap-2.5">
            {['Colours', 'Names', 'Designs', 'Gifts'].map((t) => (
              <span key={t} className="rounded-full border border-ivory/30 px-4 py-1.5 text-sm">{t}</span>
            ))}
          </div>
          <a
            href="#/custom"
            className="inline-flex min-h-12 items-center rounded-full border border-rose bg-rose px-8 text-xs uppercase tracking-[0.16em] text-espresso transition hover:border-ivory hover:bg-transparent hover:text-ivory"
          >
            Request a custom order
          </a>
        </Reveal>
        <Reveal className="order-1 md:order-2">
          <div className="group relative isolate aspect-[1/.7] overflow-hidden rounded-t-[140px] rounded-b-2xl md:aspect-[1/.9] md:rounded-t-[200px]">
            <Art kind="resin" className="transition-transform duration-[1100ms] group-hover:scale-105" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}