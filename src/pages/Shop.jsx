import { useState } from 'react'
import ProductGrid from '../components/ProductGrid'
import { useStore } from '../context/StoreContext'

const tabs = [
  ['all', 'All', '#/shop'],
  ['resin', 'Resin', '#/shop/resin'],
  ['concrete', 'Concrete', '#/shop/concrete'],
  ['crochet', 'Crochet', '#/shop/crochet'],
]

export default function Shop({ cat }) {
  const { products, loading } = useStore()
  const [sort, setSort] = useState('default')
  const active = tabs.some((t) => t[0] === cat) ? cat : 'all'

  let list = active === 'all' ? [...products] : products.filter((p) => p.cat === active)
  if (sort === 'low') list.sort((a, b) => a.price - b.price)
  if (sort === 'high') list.sort((a, b) => b.price - a.price)
if (loading)
  return <p className="px-5 py-24 text-center text-mute">Loading…</p>
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-20">
      <h1 className="text-5xl md:text-6xl">{active === 'all' ? 'Shop' : tabs.find((t) => t[0] === active)[1]}</h1>
      <p className="mt-3 text-mute">Handmade pieces from the studio.</p>

      <div className="mb-8 mt-8 flex flex-wrap items-center justify-between gap-4 md:mb-12">
        <div className="flex flex-wrap gap-2">
          {tabs.map(([key, label, href]) => (
            <a
              key={key}
              href={href}
              className={`rounded-full border px-5 py-2 text-sm transition ${
                active === key
                  ? 'border-espresso bg-espresso text-ivory'
                  : 'border-espresso/25 hover:border-espresso'
              }`}
            >
              {label}
            </a>
          ))}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort products"
          className="rounded-full border border-espresso/25 bg-ivory px-4 py-2 text-sm outline-none"
        >
          <option value="default">Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {list.length ? (
        <ProductGrid items={list} />
      ) : (
        <p className="py-20 text-center text-mute">New pieces coming soon.</p>
      )}
    </section>
  )
}