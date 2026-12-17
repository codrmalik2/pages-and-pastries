import { Wallet, Truck, Store } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionTitle } from './Menu.jsx'

const PERKS = [
  { icon: Wallet, title: 'Zero Investment', text: 'No joining fee. We pay only when you earn: 10–15% commission per order.', bg: 'bg-blush' },
  { icon: Truck, title: 'Delivery Support', text: 'We handle rider coordination and packaging guidance across Haripur.', bg: 'bg-sage' },
  { icon: Store, title: 'Future Café Counter', text: 'Partner bakers get priority counter space in our physical café.', bg: 'bg-amber-100' },
]

export default function Partnership({ onJoin }) {
  return (
    <section id="bakers" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionTitle badge="For Home Bakers" title="Bake From Home. Grow With Us." sub="A zero-investment partnership for Haripur’s female home bakers." />
      <div className="grid gap-6 md:grid-cols-3">
        {PERKS.map(({ icon: Icon, title, text, bg }, i) => (
          <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card p-6 text-center">
            <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-cocoa ${bg}`}><Icon /></div>
            <h3 className="mt-4 text-xl font-bold">{title}</h3>
            <p className="mt-2 text-sm text-cocoa/80">{text}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <button onClick={onJoin} className="pill-btn bg-blush shadow-pink">Join as Home Baker</button>
      </div>
    </section>
  )
}
