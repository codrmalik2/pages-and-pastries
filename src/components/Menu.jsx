import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import SmartImage from './SmartImage.jsx'
import { FILTERS, PRODUCTS, waLink } from '../data.js'

export function SectionTitle({ badge, title, sub }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {badge && <span className="inline-block rounded-full border-2 border-cocoa bg-sage px-4 py-1 text-xs font-bold">{badge}</span>}
      <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-cocoa/80">{sub}</p>}
    </div>
  )
}

function ProductCard({ p }) {
  const msg = `Hi Pages & Pastries! 🧁 I'd like to order:\n• ${p.name}\n• Baker: ${p.baker}\n• Price: Rs. ${p.price}\nPlease confirm availability & delivery to my area in Haripur.`
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_10px_30px_-14px_rgba(74,53,37,0.25)] hover:shadow-[0_24px_50px_-18px_rgba(244,114,182,0.45)]"
    >
      <div className="relative p-3 pb-0">
        <SmartImage
          src={p.img}
          alt={p.name}
          emoji={p.emoji}
          tint={p.tint}
          className="h-48 rounded-xl"
          imgClassName="transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold shadow-sm backdrop-blur">{p.category}</span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-lg font-bold leading-snug">{p.name}</h3>
        <p className="text-sm text-cocoa/70">{p.blurb}</p>
        <p className="mt-1 text-xs font-semibold text-cocoa/60">Baked by {p.baker}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="font-display text-2xl font-extrabold text-cocoa">Rs. {p.price}</span>
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sage transition hover:bg-emerald-700">
            <MessageCircle size={14} /> Order via WhatsApp
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Menu() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)
  return (
    <section id="menu" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionTitle badge="Phase 1" title="Home-Baked Treats Menu" sub="Small-batch bakes from Haripur’s women-run kitchens, delivered fresh." />
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist">
        {FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border-2 border-cocoa px-4 py-2 text-sm font-bold transition ${filter === f ? 'bg-blush shadow-pink' : 'bg-white/70 hover:bg-sage'}`}
          >
            {f}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <ProductCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
