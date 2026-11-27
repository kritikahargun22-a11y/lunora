import Reveal from './Reveal'
import Art from './Art'

export default function Story() {
  return (
    <section id="story" className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-20 md:px-10 md:py-28">
      <Reveal>
        <div className="group relative isolate aspect-square overflow-hidden rounded-2xl md:aspect-[4/5]">
          <Art kind="hands" className="transition-transform duration-[1100ms] group-hover:scale-105" />
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <span className="mb-5 block text-xs uppercase tracking-[0.2em] text-terra">The story behind Lunora</span>
        <h2 className="mb-6 text-4xl md:text-5xl">Made slowly. Made thoughtfully.</h2>
        <div className="max-w-[46ch] space-y-4 text-mute">
          <p>Lunora is a little creative space where simple materials become something special.</p>
          <p>From resin and concrete creations to soft crochet pieces, every product is thoughtfully handmade with patience, creativity and attention to detail.</p>
          <p>Because handmade isn't about being perfect. It's about making something that feels personal.</p>
        </div>
        <a href="#/about" className="mt-6 inline-block border-b border-current pb-1 text-xs uppercase tracking-[0.16em] transition hover:text-terra">
          Our story →
        </a>
      </Reveal>
    </section>
  )
}