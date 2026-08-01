import { motion } from 'framer-motion'

export default function SectionWrapper({
  children,
  id,
  className = '',
  narrow = false,
}) {
  return (
    <section
      id={id}
      className={`relative px-6 py-24 md:py-32 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto w-full ${narrow ? 'max-w-2xl' : 'max-w-5xl'}`}
      >
        {children}
      </motion.div>
    </section>
  )
}
