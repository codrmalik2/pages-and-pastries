import { useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import SmartImage from './SmartImage.jsx'
import { SectionTitle } from './Menu.jsx'
import { BOXES, waLink } from '../data.js'

function BoxCard({ b }) {
  const [mode, setMode] = useState(b.rent ? 'rent' : 'buy')
  const [choice, setChoice] = useState(b.options?.choices[0])
  const price = mode === 'rent' ? b.rent : b.buy
  const msg = `Hi Pages & Pastries! 📚 I'd like to order the "${b.title}".\n• Option: ${mode === 'rent' ? 'Rent Book (7 Days)' : 'Buy Book'}${choice ? `\n• ${b.options.label}: ${choice}` : ''}\n• Includes: ${b.items.join(', ')}\n• Total: Rs. ${price}`

  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_10px_30px_-14px_rgba(74,53,37,0.25)] hover:shadow-[0_24px_50px_-18px_rgba(244,114,182,0.45)]"
    >
      <div className="p-3 pb-0">
        <SmartImage
          src={b.img}
          alt={b.title}
          emoji={b.emoji}
          tint={b.tint}
          className="h-40 rounded-xl"
          imgClassName="transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 pt-4">
      <h3 className="text-xl font-bold">{b.title}</h3>
      <ul className="mt-3 space-y-1.5 text-sm">
        {b.items.map((i) => (
          <li key={i} className="flex items-center gap-2"><Check size={14} className="rounded-full bg-sage p-0.5" /> {i}</li>
        ))}
      </ul>

      {b.options && (
        <label className="mt-4 block text-xs font-bold">
          {b.options.label}
          <select value={choice} onChange={(e) => setChoice(e.target.value)} className="field mt-1">
            {b.options.choices.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Rent or buy">
        {[['rent', 'Rent Book (7 Days)', b.rent], ['buy', 'Buy Book', b.buy]].map(([k, label, p]) => (
          <button
            key={k}
            role="radio"
            aria-checked={mode === k}
            disabled={!p}
            onClick={() => setMode(k)}
            className={`rounded-2xl border-2 border-cocoa px-2 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${mode === k ? 'bg-blush shadow-pink' : 'bg-cream hover:bg-sage'}`}
          >
            {label}
            <span className="block font-medium">{p ? `Rs. ${p}` : 'Buy only'}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between pt-5">
        <span className="font-display text-2xl font-extrabold text-cocoa">Rs. {price}</span>
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sage transition hover:bg-emerald-700">
          <MessageCircle size={14} /> Order Box
        </a>
      </div>
      </div>
    </motion.article>
  )
}

export default function Boxes() {
  return (
    <section id="boxes" className="bg-blush/50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle badge="Curated Reading + Treats" title="Book & Manga Combo Boxes" sub="Rent a book for 7 days or keep it forever, paired with something sweet." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BOXES.map((b) => <BoxCard key={b.id} b={b} />)}
        </div>
        <p className="mt-6 text-center text-xs text-cocoa/70">Prices are prototype placeholders.</p>
      </div>
    </section>
  )
}
