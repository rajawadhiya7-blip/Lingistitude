import { motion } from 'framer-motion'

export default function MissionSection() {
  return (
    <section className="bg-blue-100/60 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
          className="mb-6 text-3xl font-bold sm:text-4xl">Our Mission</motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} viewport={{ once: true }}
          className="text-lg leading-relaxed text-slate-600 sm:text-xl">
          At Lingstitute, our mission is to help learners worldwide gain the confidence and skills to communicate
          effectively in English. We believe that learning English should be accessible, engaging, and empowering
          for all. Through our innovative teaching methods and supportive community, we're making quality language
          education available to everyone.
        </motion.p>
      </div>
    </section>
  )
}
