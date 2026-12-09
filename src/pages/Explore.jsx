import { CalendarCheck, SpellCheck, FileText, Languages, HelpCircle, Linkedin, Mic, MessagesSquare, Briefcase, Presentation, Handshake, LayoutGrid, Bot, Gamepad2, Coffee } from 'lucide-react'
import AnimatedCard from '../components/AnimatedCard.jsx'

const language = [
  { icon: CalendarCheck, title: 'Course Validity', description: 'Enroll in courses with flexible timelines and lifetime course validity period. Learn at your own pace and at your convenience.' },
  { icon: SpellCheck, title: 'Complete Grammar Classes', description: 'Master English grammar with comprehensive, easy-to-follow grammar classes covering all key topics.' },
  { icon: FileText, title: 'Study Material', description: 'Get access to a wide range of study materials, including textbooks, worksheets, and practice exercises.' },
  { icon: Languages, title: 'Vocabulary Builder', description: 'Expand your vocabulary with daily word lists, quizzes, and real-life usage examples.' },
  { icon: HelpCircle, title: 'Practice Questions', description: 'Enhance your skills with a variety of practice questions to assess your learning progress.' },
  { icon: Linkedin, title: 'LinkedIn Learning', description: 'Optimize your LinkedIn profile to attract opportunities and boost your visibility.' },
]
const soft = [
  { icon: Mic, title: 'Debate', description: 'Participate in debates to improve critical thinking, argument formulation, and communication skills.' },
  { icon: MessagesSquare, title: 'Discussion', description: 'Engage in discussions to enhance your ability to express ideas clearly and listen actively.' },
  { icon: Briefcase, title: 'Business Communication', description: 'Learn professional communication skills to succeed in a corporate environment.' },
  { icon: Presentation, title: 'Presentation Skills', description: 'Master the art of delivering impactful presentations with confidence.' },
  { icon: Handshake, title: 'Interactive Skills', description: 'Develop interpersonal skills and improve your ability to interact effectively with others.' },
  { icon: LayoutGrid, title: 'Learn Microsoft Tools', description: 'Gain proficiency in essential Microsoft Office tools such as Word, Excel, and PowerPoint.' },
  { icon: Bot, title: 'AI Tools to Boost Productivity', description: 'Learn to leverage AI tools to enhance your productivity and workflow.' },
  { icon: Gamepad2, title: 'Interactive Games to Build Networking', description: 'Enhance your networking skills through engaging interactive games and activities.' },
  { icon: Coffee, title: 'Etiquettes', description: 'Master professional etiquette with engaging activities to enhance your networking.' },
]

const Grid = ({ items }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((c, i) => <AnimatedCard key={c.title} {...c} delay={(i % 3) * 0.1} />)}
  </div>
)

export default function Explore() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12">
      <header className="text-center">
        <h1 className="text-2xl font-bold sm:text-3xl">Explore Our English Language and Skill Development Features</h1>
        <p className="mt-2 text-sm text-slate-600">Join us and take advantage of our language learning resources and soft skills training for a successful career.</p>
      </header>
      <section aria-labelledby="lang"><h2 id="lang" className="mb-6 text-xl font-bold">Language Learning Features</h2><Grid items={language} /></section>
      <section aria-labelledby="soft"><h2 id="soft" className="mb-6 text-xl font-bold">Soft Skills for Interviews and Career Growth</h2><Grid items={soft} /></section>
    </div>
  )
}
