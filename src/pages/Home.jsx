import { Link } from 'react-router-dom'
import { BookOpen, Users, Award, Presentation } from 'lucide-react'
import AnimatedCard from '../components/AnimatedCard.jsx'

const features = [
  { icon: BookOpen, title: 'Theoretical Foundation', description: 'Dive deep into communication principles and frameworks, building a strong conceptual base.' },
  { icon: Users, title: 'Practical Application', description: 'Put theory into practice with interactive exercises, simulations, and real-world scenarios.' },
  { icon: Award, title: 'Industry Recognition', description: 'Gain skills and credentials valued by top companies in the corporate world.' },
]

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 text-center md:grid-cols-2 md:py-24 md:text-left">
          <div>
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">New Batch Starting Soon</span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Master Corporate <span className="text-blue-600">Communication</span>
            </h1>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Learn from top professors and industry experts from IITs and IIITs. Elevate your professional communication skills.
            </p>
            <Link to="/contact" className="mt-6 inline-block rounded-md bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow hover:opacity-90">
              Start Your Journey
            </Link>
          </div>
          <div className="mx-auto flex aspect-[4/3] w-full max-w-md items-center justify-center rounded-2xl bg-blue-100 shadow-xl" aria-hidden>
            <Presentation className="h-24 w-24 text-blue-600 sm:h-32 sm:w-32" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => <AnimatedCard key={f.title} {...f} delay={i * 0.1} />)}
        </div>
      </section>
    </>
  )
}
