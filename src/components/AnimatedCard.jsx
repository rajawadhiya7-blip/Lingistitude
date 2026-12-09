import { motion } from 'framer-motion'

export default function AnimatedCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03 }}
      className="rounded-lg bg-white p-6 shadow-md"
    >
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Icon className="h-6 w-6" aria-hidden />
        </div>
      )}
      <h3 className="mb-2 text-lg font-bold text-blue-700">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-600">{description}</p>
    </motion.article>
  )
}
