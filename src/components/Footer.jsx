import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

const sections = [
  { title: 'Company', items: [['About', '/about'], ['Contact', '/contact']] },
  { title: 'Learn', items: [['Language Features', '/explore'], ['Soft Skills', '/explore']] },
  { title: 'Connect', items: [['LinkedIn', 'https://www.linkedin.com'], ['Instagram', 'https://www.instagram.com'], ['YouTube', 'https://www.youtube.com']] },
]

// Accordion on mobile, always-open columns from md: upward
function FooterSection({ title, items }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-slate-700 md:border-0">
      <button
        className="flex w-full items-center justify-between py-3 text-left font-semibold md:pointer-events-none md:py-0 md:pb-3"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
      >
        {title}
        <ChevronDown className={`h-4 w-4 transition-transform md:hidden ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <ul className={`${open ? 'block' : 'hidden'} space-y-2 pb-3 text-sm text-slate-300 md:block md:pb-0`}>
        {items.map(([label, href]) => (
          <li key={label}>
            {href.startsWith('http')
              ? <a href={href} target="_blank" rel="noreferrer" className="hover:text-white">{label}</a>
              : <Link to={href} className="hover:text-white">{label}</Link>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white" role="contentinfo">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-4 md:gap-8">
        <div className="pb-4 md:pb-0">
          <p className="text-xl font-extrabold text-blue-400">Lingstitute</p>
          <p className="mt-2 max-w-xs text-sm text-slate-300">Learn English and corporate communication from experienced instructors.</p>
        </div>
        {sections.map(s => <FooterSection key={s.title} {...s} />)}
      </div>
      <p className="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Lingstitute. Built with React.js and Tailwind CSS.
      </p>
    </footer>
  )
}
