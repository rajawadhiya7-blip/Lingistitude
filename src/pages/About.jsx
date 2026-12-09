import { Clock, GraduationCap, Globe2 } from 'lucide-react'
import MissionSection from '../components/MissionSection.jsx'
import AnimatedCard from '../components/AnimatedCard.jsx'

const reasons = [
  { icon: Clock, title: 'Learn Anytime, Anywhere', description: 'With our flexible online courses, you can learn English at your own pace, from anywhere in the world.' },
  { icon: GraduationCap, title: 'Expert Instructors', description: 'Our instructors are experienced, certified, and passionate about teaching English to learners of all levels.' },
  { icon: Globe2, title: 'Join a Global Community', description: 'Connect with thousands of learners from different parts of the world. Share experiences and improve together.' },
]

export default function About() {
  return (
    <>
      <MissionSection />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">Why Learn With Us</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => <AnimatedCard key={r.title} {...r} delay={i * 0.1} />)}
        </div>
      </section>
    </>
  )
}
