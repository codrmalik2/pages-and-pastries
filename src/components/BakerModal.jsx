import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, PartyPopper } from 'lucide-react'
import { AREAS, SPECIALTIES } from '../data.js'

const EMPTY = { name: '', brand: '', specialty: SPECIALTIES[0], area: AREAS[0], whatsapp: '' }

function Field({ label, error, children }) {
  return (
    <label className="block text-xs font-bold">
      {label}
      <div className="mt-1">{children}</div>
      {error && <span className="mt-1 block font-semibold text-rose-600">{error}</span>}
    </label>
  )
}

export default function BakerModal({ open, onClose }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your name'
    if (!form.brand.trim()) er.brand = 'Please enter your kitchen / brand name'
    if (!/^[+\d][\d\s-]{9,14}$/.test(form.whatsapp.trim())) er.whatsapp = 'Enter a valid WhatsApp number'
    setErrors(er)
    if (Object.keys(er).length === 0) setDone(true) // prototype: no backend
  }

  const close = () => {
    onClose()
    setTimeout(() => { setDone(false); setForm(EMPTY); setErrors({}) }, 300)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/50 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="baker-title"
            className="card max-h-[92vh] w-full max-w-lg overflow-y-auto bg-cream p-6"
            initial={{ scale: 0.85, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h3 id="baker-title" className="text-2xl font-extrabold">
                {done ? 'You’re in! 🎉' : 'Join as Home Baker'}
              </h3>
              <button onClick={close} aria-label="Close" className="rounded-full border-2 border-cocoa p-1.5">
                <X size={16} />
              </button>
            </div>
            {done ? (
              <div className="py-8 text-center">
                <PartyPopper className="mx-auto" size={48} />
                <p className="mt-4 font-semibold">Thank you, {form.name}!</p>
                <p className="mt-1 text-sm text-cocoa/80">
                  We received <b>{form.brand}</b>. Our team will message you on WhatsApp ({form.whatsapp}) soon.
                </p>
                <button onClick={close} className="pill-btn mt-6 bg-sage">Done</button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
                <Field label="Your Name" error={errors.name}>
                  <input className="field" value={form.name} onChange={set('name')} placeholder="e.g. Ayesha Khan" />
                </Field>
                <Field label="Kitchen / Brand Name" error={errors.brand}>
                  <input className="field" value={form.brand} onChange={set('brand')} placeholder="e.g. Ayesha’s Home Kitchen" />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Specialty">
                    <select className="field" value={form.specialty} onChange={set('specialty')}>
                      {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </Field>
                  <Field label="Haripur Area">
                    <select className="field" value={form.area} onChange={set('area')}>
                      {AREAS.map((a) => <option key={a}>{a}</option>)}
                    </select>
                  </Field>
                </div>
                <Field label="WhatsApp Number" error={errors.whatsapp}>
                  <input className="field" type="tel" value={form.whatsapp} onChange={set('whatsapp')} placeholder="03xx xxxxxxx" />
                </Field>
                <button type="submit" className="pill-btn w-full bg-blush shadow-pink">Submit Application</button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
