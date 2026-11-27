import Hero from '../components/Hero'
import Collections from '../components/Collections'
import SectionHead from '../components/SectionHead'
import ProductGrid from '../components/ProductGrid'
import CustomBanner from '../components/CustomBanner'
import Story from '../components/Story'
import Why from '../components/Why'
import Insta from '../components/Insta'
import Reviews from '../components/Reviews'
import Newsletter from '../components/Newsletter'
import { useStore } from '../context/StoreContext'

export default function Home() {
  const { products } = useStore()
  return (
    <>
      <Hero />
      <Collections />

      <section id="shop" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-28">
        <SectionHead
          title="A Few Favourites"
          sub="Handmade pieces that deserve a little space in your world."
          linkText="Shop all →"
        />
        <ProductGrid items={products.filter((p) => !p.isNew)} />
      </section>

      <section className="bg-beige py-16 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <SectionHead title="Just Added" sub="Freshly made pieces from the studio." linkText="View all →" />
          <ProductGrid items={products.filter((p) => p.isNew)} />
        </div>
      </section>

      <CustomBanner />
      <Story />
      <Why />
      <Insta />
      <Reviews />
      <Newsletter />
    </>
  )
}