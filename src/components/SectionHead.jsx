import Reveal from './Reveal'

export default function SectionHead({ title, sub, linkText, href = '#/shop' }) {
  return (
    <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-12">
      <div>
        <h2 className="text-4xl md:text-5xl">{title}</h2>
        {sub && <p className="mt-3 max-w-md text-mute">{sub}</p>}
      </div>
      {linkText && (
        <a href={href} className="border-b border-current pb-1 text-xs uppercase tracking-[0.16em] transition hover:text-terra">
          {linkText}
        </a>
      )}
    </Reveal>
  )
}