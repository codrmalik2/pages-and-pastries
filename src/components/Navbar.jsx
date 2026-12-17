import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#boxes', label: 'Book & Manga Boxes' },
  { href: '#bakers', label: 'Home Bakers' },
  { href: '#cafe', label: 'Our Café (Phase 2)' },
]

export default function Navbar({ onJoin }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b-2 border-cocoa/10 bg-blush/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
        <a href="#top" className="flex items-center gap-2">
          <Logo />
          <span className="font-display text-lg font-extrabold leading-tight sm:text-xl">Pages &amp; Pastries</span>
        </a>
        <ul className="hidden items-center gap-6 text-sm font-semibold lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3 py-1.5 transition hover:bg-sage">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={onJoin} className="pill-btn hidden bg-sage shadow-sage sm:inline-flex">Join as Home Baker</button>
          <button className="rounded-full border-2 border-cocoa p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t-2 border-cocoa/10 bg-blush px-4 pb-4 lg:hidden">
          <ul className="flex flex-col gap-1 py-2 text-sm font-semibold">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-full px-3 py-2 hover:bg-sage">{l.label}</a>
              </li>
            ))}
          </ul>
          <button onClick={() => { setOpen(false); onJoin() }} className="pill-btn w-full bg-sage">Join as Home Baker</button>
        </div>
      )}
    </header>
  )
}
