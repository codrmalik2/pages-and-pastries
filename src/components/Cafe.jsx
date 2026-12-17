import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Users, CameraOff, Armchair, Library, CheckCircle2, Crown } from 'lucide-react'
import { SectionTitle } from './Menu.jsx'

const FEATURES = [
  { icon: Users, label: '100% Female Staff' },
  { icon: ShieldCheck, label: 'Strict Privacy & Niqab-Friendly' },
  { icon: CameraOff, label: 'No-Photography Policy' },
  { icon: Armchair, label: 'Cozy Floor Seating' },
  { icon: Library, label: 'Manga Library' },
]

export default function Cafe() {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [joined, setJoined] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const v = value.trim()
    const ok = /^\S+@\S+\.\S+$/.test(v) || /^[+\d][\d\s-]{9,14}$/.test(v)
    if (!ok) return setError('Enter a valid WhatsApp number or email')
    setError('')
    setJoined(true) // prototype: no backend
  }

  return (
    <section id="cafe" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="card overflow-hidden bg-gradient-to-br from-sage via-cream to-blush p-6 sm:p-12">
        <SectionTitle badge="Phase 2 • Coming Soon" title="The Safe-Space Women-Only Book & Manga Café" sub="Haripur’s first lounge where every woman can read, relax and be herself." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURES.map(({ icon: Icon, label }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="rounded-3xl border-2 border-cocoa bg-white/80 p-4 text-center">
              <Icon className="mx-auto" />
              <p className="mt-2 text-sm font-bold">{label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-lg text-center">
          {joined ? (
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex items-center gap-2 rounded-full border-2 border-cocoa bg-white px-5 py-3 font-bold shadow-sage">
              <CheckCircle2 className="text-emerald-600" /> You’re on the VIP list! 💖
            </motion.div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label htmlFor="waitlist" className="mb-2 flex items-center justify-center gap-2 font-bold"><Crown size={16} /> Join the VIP Waitlist</label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input id="waitlist" className="field flex-1" value={value} onChange={(e) => setValue(e.target.value)} placeholder="WhatsApp number or email" />
                <button type="submit" className="pill-btn bg-blush shadow-pink">Join Waitlist</button>
              </div>
              {error && <p className="mt-2 text-xs font-semibold text-rose-600">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
