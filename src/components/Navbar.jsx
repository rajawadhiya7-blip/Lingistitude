import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Globe, Menu, X, MessageCircle, ChevronDown } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/explore', label: 'Explore' },
  { to: '/contact', label: 'Contact' },
]
// Replace with your real WhatsApp number (country code, no +)
const WHATSAPP = 'https://wa.me/910000000000?text=Hi%20Lingstitute%2C%20I%20want%20to%20enroll'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [enrollOpen, setEnrollOpen] = useState(false)

  // Scroll locking while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-blue-600 ${isActive ? 'text-blue-600' : 'text-slate-700'}`

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur" role="banner">
      <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-blue-600">
          <Globe className="h-5 w-5" aria-hidden /> Lingstitute
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {links.map(l => <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>)}
          <div className="relative">
            <button
              onClick={() => setEnrollOpen(v => !v)}
              aria-expanded={enrollOpen}
              className="flex items-center gap-1 rounded-md border border-blue-600 px-4 py-1.5 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            >
              Enroll Now <ChevronDown className="h-4 w-4" aria-hidden />
            </button>
            {enrollOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-md border bg-white p-1 shadow-lg">
                <Link to="/contact" onClick={() => setEnrollOpen(false)} className="block rounded px-3 py-2 text-sm hover:bg-blue-50">Enroll Online</Link>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded px-3 py-2 text-sm hover:bg-blue-50">
                  <MessageCircle className="h-4 w-4" aria-hidden /> Enroll via WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>

        <button
          className="rounded-md bg-slate-100 p-2 md:hidden"
          onClick={() => setOpen(v => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-16 h-[calc(100vh-4rem)] overflow-y-auto border-t bg-white px-4 py-4 md:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l.to}>
                <NavLink to={l.to} onClick={() => setOpen(false)} className={({ isActive }) => `block rounded px-3 py-3 text-base font-medium ${isActive ? 'bg-blue-50 text-blue-600' : ''}`}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" onClick={() => setOpen(false)} className="mt-4 block rounded-md border border-blue-600 py-3 text-center font-semibold text-blue-600">Enroll Online</Link>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-2 flex items-center justify-center gap-2 py-3 text-sm">
            <MessageCircle className="h-4 w-4" aria-hidden /> Enroll via WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
