import { useState } from 'react'
import { motion } from 'framer-motion'

const field = 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const set = k => e => setForm({ ...form, [k]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    // TODO: send `form` to your backend / EmailJS / Formspree here
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
      className="mx-auto w-full max-w-md rounded-lg bg-white p-6 shadow-lg sm:p-8">
      <h2 className="mb-6 text-center text-2xl font-bold">Get in Touch</h2>
      {sent && <p role="status" className="mb-4 rounded bg-green-50 p-3 text-sm text-green-700">Message sent! We'll get back to you as soon as possible.</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">Name</label>
          <input id="name" type="text" required value={form.name} onChange={set('name')} placeholder="Your Name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">Email</label>
          <input id="email" type="email" required value={form.email} onChange={set('email')} placeholder="your@email.com" className={field} />
        </div>
        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">Message</label>
          <textarea id="message" rows={4} required value={form.message} onChange={set('message')} placeholder="Your message here..." className={field} />
        </div>
        <button type="submit" className="w-full rounded-md bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">Send Message</button>
      </form>
    </motion.div>
  )
}
