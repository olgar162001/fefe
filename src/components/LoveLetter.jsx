import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function LoveLetter({ letter, onContinue }) {
  const fullText = useMemo(
    () =>
      [
        letter.greeting,
        '',
        ...letter.paragraphs,
        '',
        `${letter.closing} ♥`,
        '',
        letter.signature,
      ].join('\n\n'),
    [letter],
  )

  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i += 1
      setDisplayed(fullText.slice(0, i))
      if (i >= fullText.length) {
        clearInterval(id)
        setTimeout(() => setDone(true), 600)
      }
    }, 22)
    return () => clearInterval(id)
  }, [fullText])

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-16">
      <div className="glow-orb absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-rose/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 text-center font-body text-[11px] tracking-[0.35em] text-champagne uppercase"
        >
          A Letter For You
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="letter-paper relative rounded-sm px-8 py-10 md:px-12 md:py-14"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-6 top-0 h-1 bg-gradient-to-r from-transparent via-rose-deep/30 to-transparent"
          />

          <pre
            className={`whitespace-pre-wrap font-display text-lg leading-[1.85] text-[#2a2420] md:text-xl ${
              !done ? 'cursor-blink' : ''
            }`}
            style={{ fontStyle: 'italic' }}
          >
            {displayed}
          </pre>
        </motion.div>

        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-12 flex justify-center"
            >
              <motion.button
                type="button"
                onClick={onContinue}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full border border-rose/30 bg-rose/10 px-10 py-4 text-sm tracking-[0.2em] text-ivory uppercase transition-colors hover:border-rose/60 hover:bg-rose/20"
              >
                One Last Thing
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
