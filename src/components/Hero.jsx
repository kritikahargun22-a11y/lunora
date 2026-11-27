import { motion } from 'framer-motion'
import Art from './Art'

const fade = (i) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] },
})

export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 md:px-10 md:pb-24 md:pt-14">
      <div className="grid items-center gap-8 md:grid-cols-[1.02fr_1fr] md:gap-16">
        <div className="order-2 md:order-1">
          <motion.span {...fade(0)} className="mb-5 block text-xs uppercase tracking-[0.2em] text-terra">
            Handmade • Unique • Made with love
          </motion.span>
          <motion.h1 {...fade(1)} className="mb-6 text-[clamp(2.8rem,7.4vw,6rem)]">
            Little things,<br />beautifully made.
          </motion.h1>
          <motion.p {...fade(2)} className="mb-9 max-w-[44ch] text-[17px] text-mute">
            Thoughtfully handcrafted pieces made to bring a little more beauty, warmth and personality into everyday life.
          </motion.p>
          <motion.div {...fade(3)} className="flex flex-wrap gap-3.5">
            <a href="#/shop" className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-espresso bg-espresso px-8 text-xs uppercase tracking-[0.16em] text-ivory transition hover:bg-transparent hover:text-espresso sm:flex-none">
              Shop collection
            </a>
            <a href="#/custom" className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-espresso px-8 text-xs uppercase tracking-[0.16em] transition hover:bg-espresso hover:text-ivory sm:flex-none">
              Explore custom
            </a>
          </motion.div>
        </div>

        <div className="relative order-1 mx-auto aspect-[1/.95] w-full max-w-[460px] md:order-2 md:aspect-[1/1.08] md:max-w-[600px] md:justify-self-end">
          <div className="absolute left-0 top-[6%] h-[62%] w-[56%] overflow-hidden rounded-t-[200px] rounded-b-2xl shadow-2xl shadow-espresso/20"><Art kind="resin" /></div>
          <div className="absolute right-0 top-0 h-[42%] w-[40%] overflow-hidden rounded-2xl rounded-br-[200px] shadow-2xl shadow-espresso/20"><Art kind="concrete" /></div>
          <div className="absolute bottom-0 right-[4%] h-1/2 w-1/2 overflow-hidden rounded-2xl shadow-2xl shadow-espresso/20"><Art kind="crochet" /></div>
          <div className="absolute bottom-0 left-[8%] h-[26%] w-[30%] overflow-hidden rounded-full shadow-2xl shadow-espresso/20"><Art kind="decor" /></div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-[34%] top-[60%] z-10 whitespace-nowrap rounded-full bg-white px-5 py-2.5 font-serif text-lg italic shadow-xl shadow-espresso/20"
          >
            Handcrafted with love ✦
          </motion.div>
        </div>
      </div>
    </section>
  )
}