import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Sparkles, Heart, Move3d } from 'lucide-react'
import { MODEL_URL, HERO_IMAGES } from '../data.js'

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

/** Layered photo collage with cursor-driven 3D tilt + gentle floating. */
function PhotoShowcase() {
  const [ready, setReady] = useState(false)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 14 })
  const sy = useSpring(my, { stiffness: 120, damping: 14 })
  const rotateY = useTransform(sx, (v) => v)
  const rotateX = useTransform(sy, (v) => v)

  useEffect(() => {
    if (!MODEL_URL) return
    import('@google/model-viewer').then(() => setReady(true)).catch(() => setReady(false))
  }, [])

  if (MODEL_URL && ready) {
    return (
      <model-viewer
        src={MODEL_URL}
        alt="3D pastel cupcake and books"
        camera-controls
        auto-rotate
        shadow-intensity="1"
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      />
    )
  }

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 16)
    my.set(-((e.clientY - r.top) / r.height - 0.5) * 14)
  }

  return (
    <div
      className="perspective relative flex h-full w-full items-center justify-center"
      onPointerMove={onMove}
      onPointerLeave={() => { mx.set(0); my.set(0) }}
    >
      <motion.div
        className="preserve-3d relative h-full w-full"
        style={{ rotateX, rotateY }}
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
      >
        {/* stacked books & manga — base layer */}
        <motion.figure
          className="absolute bottom-6 left-2 h-40 w-56 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_20px_40px_-18px_rgba(74,53,37,0.5)] sm:w-64"
          style={{ transform: 'translateZ(30px) rotate(-5deg)' }}
        >
          <img src={HERO_IMAGES.books} alt="Stacked novels and manga volumes" className="h-full w-full object-cover" loading="eager" />
        </motion.figure>

        {/* iced matcha latte — right floating card */}
        <motion.figure
          className="absolute -right-1 top-2 h-44 w-32 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_20px_45px_-18px_rgba(52,211,153,0.6)] sm:h-52 sm:w-36"
          style={{ transform: 'translateZ(80px) rotate(6deg)' }}
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.4 }}
        >
          <img src={HERO_IMAGES.matcha} alt="Iced green matcha latte" className="h-full w-full object-cover" loading="eager" />
        </motion.figure>

        {/* strawberry cupcake — hero focal layer */}
        <motion.figure
          className="absolute left-10 top-6 h-48 w-48 overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_25px_50px_-15px_rgba(244,114,182,0.7)] sm:h-56 sm:w-56"
          style={{ transform: 'translateZ(130px) rotate(-3deg)' }}
          animate={{ y: [0, -14, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
        >
          <img src={HERO_IMAGES.cupcake} alt="Pink strawberry cupcake" className="h-full w-full object-cover" loading="eager" />
        </motion.figure>

        <span className="absolute left-4 top-2 text-3xl" style={{ transform: 'translateZ(150px)' }}>✨</span>
        <span className="absolute bottom-8 right-6 text-3xl" style={{ transform: 'translateZ(160px)' }}>🍓</span>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-cocoa bg-blush px-4 py-1.5 text-xs font-bold shadow-pink sm:text-sm">
          <Heart size={14} className="fill-pink-400 text-pink-500" /> 100% By Women, For Women • Haripur
        </span>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          Stories, Manga &amp; Homemade Treats — <span className="rounded-2xl bg-sage px-2">Strictly For Her</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-cocoa/85 sm:text-lg">
          Order fresh homemade desserts from Haripur’s talented female home-bakers paired with your favorite novels &amp; manga. Supporting women today to build Haripur’s first niqab-friendly safe-space book café.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => scrollTo('menu')} className="pill-btn bg-blush shadow-pink">Order Treats &amp; Books</button>
          <button onClick={() => scrollTo('cafe')} className="pill-btn bg-sage shadow-sage"><Sparkles size={16} /> Explore Safe-Space Vision</button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative mx-auto w-full max-w-md"
      >
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-blush via-cream to-sage p-4 shadow-[0_30px_60px_-20px_rgba(244,114,182,0.5)]">
          {/* soft warm sunlight */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-200/50 blur-3xl" />
          <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1 rounded-full border border-line bg-white/90 px-3 py-1 text-xs font-bold backdrop-blur">
            <Move3d size={14} /> Move your cursor
          </div>
          <PhotoShowcase />
        </div>
        <motion.div
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ repeat: Infinity, duration: 5 }}
          className="absolute -bottom-4 -left-3 rounded-2xl border border-line bg-white px-3 py-2 text-xs font-bold shadow-soft"
        >
          🧁 Fresh from Haripur kitchens
        </motion.div>
      </motion.div>
    </section>
  )
}
