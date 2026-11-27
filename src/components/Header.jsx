import { useState } from 'react'
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'

const links = [
  ['Home', '#/'],
  ['Shop', '#/shop'],
  ['Resin', '#/shop/resin'],
  ['Concrete', '#/shop/concrete'],
  ['Crochet', '#/shop/crochet'],
  ['Custom', '#/custom'],
  ['About', '#/about'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { cartCount, wish } = useStore()

  const Badge = ({ n }) =>
    n > 0 && (
      <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-terra px-1 text-[10px] text-white">
        {n}
      </span>
    )

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/10 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[72px] md:px-10">
        <a href="#/" className="font-serif text-3xl font-semibold">Lunora</a>

        <nav
          className={`absolute inset-x-0 top-full overflow-hidden bg-ivory transition-[max-height] duration-500 md:static md:max-h-none md:bg-transparent ${
            open ? 'max-h-[480px] border-b border-beige' : 'max-h-0'
          }`}
        >
          <ul className="flex flex-col px-6 pb-6 md:flex-row md:gap-8 md:p-0">
            {links.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="group relative block border-b border-beige py-3.5 text-lg md:border-0 md:py-1.5 md:text-sm"
                >
                  {label}
                  <span className="absolute bottom-0 left-0 hidden h-px w-full origin-left scale-x-0 bg-terra transition-transform duration-300 group-hover:scale-x-100 md:block" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center">
          <button aria-label="Search" className="relative grid h-11 w-11 place-items-center rounded-full transition hover:bg-beige">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button aria-label="Wishlist" className="relative grid h-11 w-11 place-items-center rounded-full transition hover:bg-beige">
            <Heart size={20} strokeWidth={1.5} />
            <Badge n={wish.length} />
          </button>
          <a href="#/cart" aria-label="Bag" className="relative grid h-11 w-11 place-items-center rounded-full transition hover:bg-beige">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <Badge n={cartCount} />
          </a>
          <button
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-beige md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}