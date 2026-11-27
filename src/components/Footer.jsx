const cols = [
  ['SHOP', [['All Products', '#/shop'], ['Resin', '#/shop/resin'], ['Concrete', '#/shop/concrete'], ['Crochet', '#/shop/crochet'], ['New Arrivals', '#/shop']]],
  ['HELP', [['Contact', '#'], ['Shipping', '#'], ['Returns', '#'], ['FAQs', '#'], ['Care Instructions', '#']]],
  ['CONNECT', [['Instagram', '#'], ['Pinterest', '#'], ['WhatsApp', '#']]],
]

export default function Footer() {
  return (
    <footer className="bg-espresso px-5 pb-7 pt-16 text-ivory md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <a href="#/" className="mb-2 block font-serif text-3xl font-semibold">Lunora</a>
            <p className="max-w-[28ch] text-[#cdbdae]">Little things, beautifully made.</p>
          </div>
          {cols.map(([head, links]) => (
            <div key={head}>
              <h4 className="mb-4 font-sans text-xs font-medium tracking-[0.2em] text-rose">{head}</h4>
              <ul className="m-0 list-none p-0">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="inline-block py-1.5 text-[#e8dccd] transition duration-300 hover:translate-x-1 hover:text-rose">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-ivory/15 pt-6 text-sm text-[#b9a898]">
          © 2026 Lunora. All rights reserved.
        </div>
      </div>
    </footer>
  )
}