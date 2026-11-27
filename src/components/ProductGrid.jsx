import ProductCard from './ProductCard'

export default function ProductGrid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-7">
      {items.map((p, i) => (
        <ProductCard key={p.id} p={p} delay={(i % 4) * 0.07} />
      ))}
    </div>
  )
}