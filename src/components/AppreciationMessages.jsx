import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'

export default function AppreciationMessages({ messages }) {
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!inView) return undefined
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % messages.length)
    }, 2800)
    return () => clearInterval(id)
  }, [inView, messages.length])

  return (
    <SectionWrapper id="appreciate" narrow>
      <div className="text-center">
        <p className="mb-4 font-body text-[11px] tracking-[0.35em] text-champagne uppercase">
          Things I Appreciate
        </p>
        <h2 className="font-display text-4xl text-ivory md:text-5xl">
          Quietly, and often
        </h2>
      </div>

      <motion.div
        onViewportEnter={() => setInView(true)}
        onViewportLeave={() => setInView(false)}
        viewport={{ amount: 0.5 }}
        className="relative mt-16 flex min-h-[180px] items-center justify-center"
      >
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-rose/5 to-transparent" />

        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 px-4 text-center font-display text-2xl leading-snug text-ivory md:text-4xl"
          >
            {messages[active]}
          </motion.p>
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 flex flex-wrap justify-center gap-1.5">
        {messages.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show appreciation ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === active
                ? 'w-6 bg-rose'
                : 'w-1.5 bg-ivory/20 hover:bg-ivory/40'
            }`}
          />
        ))}
      </div>

      <p className="mt-8 text-center font-body text-xs tracking-widest text-ivory-muted/70">
        {active + 1} / {messages.length}
      </p>
    </SectionWrapper>
  )
}
