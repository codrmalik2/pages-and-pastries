import { Instagram, Facebook, MapPin } from 'lucide-react'
import Logo from './Logo.jsx'
import { ZONES } from '../data.js'

export default function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-cocoa/20 bg-blush/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Logo />
            <span className="font-display text-xl font-extrabold">Pages &amp; Pastries</span>
          </div>
          <p className="mt-3 text-sm text-cocoa/80">
            Born in Haripur from a love of stories and sweets. We back local women bakers today so we can open a safe, women-only book &amp; manga café tomorrow.
          </p>
        </div>
        <div>
          <h4 className="font-bold">Follow Us</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a href="https://instagram.com/pagesandpastries.hpr" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
              <Instagram size={16} /> @pagesandpastries.hpr
            </a>
            <a href="https://facebook.com/pagesandpastries.hpr" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
              <Facebook size={16} /> @pagesandpastries.hpr
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold">Haripur Delivery Zones</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {ZONES.map((z) => (
              <li key={z} className="inline-flex items-center gap-1 rounded-full border-2 border-cocoa/60 bg-sage px-3 py-1 text-xs font-semibold">
                <MapPin size={12} /> {z}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t-2 border-cocoa/10 py-4 text-center text-xs font-semibold">
        <span className="rounded-full border-2 border-cocoa bg-white px-3 py-1">Digital Marketing Project Prototype</span>
        <p className="mt-2 text-cocoa/70">© 2026 Pages &amp; Pastries, Haripur</p>
      </div>
    </footer>
  )
}
