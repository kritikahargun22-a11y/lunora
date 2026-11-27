import SectionHead from './SectionHead'
import Reveal from './Reveal'
import Art from './Art'

const tiles = [
  { kind: 'resin', label: 'Resin making', tall: true },
  { kind: 'concrete', label: 'Concrete casting' },
  { kind: 'crochet', label: 'Crochet work' },
  { kind: 'decor', label: 'Finished pieces' },
  { kind: 'pack', label: 'Packaging', tall: true },
  { kind: 'studio', label: 'Behind the scenes' },
]

export default function Insta() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 text-center md:px-10 md:py-28">
      <SectionHead title="Inside the Studio" sub="A little glimpse of what we're making." />
      <div className="grid auto-rows-[150px] grid-cols-3 gap-2.5 text-left md:auto-rows-[260px] md:gap-3">
        {tiles.map((t, i) => (
          <Reveal key={t.label} delay={i * 0.06} className={t.tall ? 'row-span-2' : ''}>
            <a href="#" className="group relative isolate block h-full overflow-hidden rounded-xl md:rounded-2xl">
              <Art kind={t.kind} className="transition-transform duration-[1100ms] group-hover:scale-105" />
              <span className="absolute bottom-2.5 left-2.5 rounded-full bg-ivory/90 px-3 py-1 text-[11px] opacity-100 transition duration-300 md:text-xs md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                {t.label}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-mute">@lunora</p>
      <a
        href="#"
        className="mt-4 inline-flex min-h-12 items-center rounded-full border border-espresso px-8 text-xs uppercase tracking-[0.16em] transition hover:bg-espresso hover:text-ivory"
      >
        Follow @lunora
      </a>
    </section>
  )
}