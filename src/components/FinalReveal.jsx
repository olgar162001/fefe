import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'

const BEATS = [
  { text: 'There are millions of websites online...', pause: 2800 },
  { text: 'But only one was built because of you.', pause: 3200 },
  { text: 'Every animation.', pause: 1600 },
  { text: 'Every design choice.', pause: 1600 },
  { text: 'Every line of code.', pause: 1800 },
  { text: 'Was created to make you smile.', pause: 2800 },
]

export default function FinalReveal({ herName }) {
  const [index, setIndex] = useState(0)
  const [showFinale, setShowFinale] = useState(false)

  useEffect(() => {
    if (showFinale) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#d4a0a8', '#c9b896', '#f3eee8', '#e8b4bc'],
      })
      return undefined
    }

    if (index >= BEATS.length) {
      const t = setTimeout(() => setShowFinale(true), 600)
      return () => clearTimeout(t)
    }

    const t = setTimeout(() => setIndex((i) => i + 1), BEATS[index].pause)
    return () => clearTimeout(t)
  }, [index, showFinale])

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-6">
      <div className="glow-orb absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/15 blur-3xl" />

      <div className="relative z-10 w-full max-w-2xl text-center">
        <AnimatePresence mode="wait">
          {!showFinale && index < BEATS.length && (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl leading-snug text-ivory md:text-5xl"
            >
              {BEATS[index].text}
            </motion.p>
          )}

          {showFinale && (
            <motion.div
              key="finale"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="space-y-8"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 1 }}
                className="font-display text-4xl text-gradient md:text-6xl"
              >
                Happy Girlfriend&apos;s Day ♥
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="font-body text-lg text-ivory-muted md:text-xl"
              >
                Thank you for being my favorite person
                {herName ? `, ${herName}` : ''}.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="pt-10 font-body text-[10px] tracking-[0.35em] text-ivory-muted uppercase"
              >
                Every Line of Code Leads To You
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
