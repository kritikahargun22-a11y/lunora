import { Heart } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import Art from './Art'
import Reveal from './Reveal'

const hoverKind = { resin: 'decor', concrete: 'hands', crochet: 'pack', decor: 'resin' }

export default function ProductCard({ p, delay = 0 }) {
  const { wish, toggleWish, addToCart } = useStore()
  const liked = wish.includes(p.id)

  return (
    <Reveal delay={delay}>
      <article className="group rounded-2xl bg-white p-2 pb-4 transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/10 md:p-3 md:pb-5">
        <div className="relative isolate aspect-square overflow-hidden rounded-xl">
          {p.isNew && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-ivory px-2.5 py-1 text-[10px] tracking-[0.16em] text-terra">
              NEW
            </span>
          )}
          <button
            aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={liked}
            onClick={() => toggleWish(p)}
            className="absolute right-2.5 top-2.5 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 transition hover:scale-110"
          >
            <Heart size={18} strokeWidth={1.6} className={liked ? 'fill-terra stroke-terra' : ''} />
          </button>

          <Art kind={p.cat} img={p.img} alt={p.name} className="transition-transform duration-[1100ms] group-hover:scale-105" />
          <Art kind={hoverKind[p.cat]} className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="px-1.5 pt-4 text-center">
          <h3 className="font-sans text-[15px] font-medium leading-snug">{p.name}</h3>
          <p className="mb-3.5 mt-1 text-[15px] text-mute">₹{p.price}</p>
          <button
            onClick={() => addToCart(p)}
            className="min-h-11 w-full rounded-full border border-espresso/25 text-[13px] tracking-wide transition hover:border-espresso hover:bg-espresso hover:text-ivory active:scale-[0.98]"
          >
            Add to Cart
          </button>
        </div>
      </article>
    </Reveal>
  )
}