import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'

const BOOT_LINES = [
  { text: 'Initializing...', delay: 400 },
  { text: 'Loading emotions...', delay: 1100 },
  { text: 'Compiling happiness...', delay: 1900 },
  { text: 'Finding something special...', delay: 2800 },
  { text: 'Result found:', delay: 3800 },
]

export default function IntroLoader({ onOpen, herName }) {
  const [visibleLines, setVisibleLines] = useState(0)
  const [showName, setShowName] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const opened = useRef(false)

  useEffect(() => {
    const timers = BOOT_LINES.map((line, index) =>
      setTimeout(() => setVisibleLines(index + 1), line.delay),
    )
    const nameTimer = setTimeout(() => setShowName(true), 4500)
    const btnTimer = setTimeout(() => setShowButton(true), 5600)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(nameTimer)
      clearTimeout(btnTimer)
    }
  }, [])

  const handleOpen = () => {
    if (opened.current) return
    opened.current = true

    const end = Date.now() + 1200
    const colors = ['#d4a0a8', '#c9b896', '#f3eee8', '#e8b4bc']

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
    onOpen()
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(243,238,232,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(243,238,232,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 w-full max-w-xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8 font-body text-[11px] tracking-[0.35em] text-ivory-muted uppercase"
        >
          System boot · personal gift
        </motion.p>

        <div className="glass overflow-hidden rounded-2xl p-6 md:p-8">
          <div className="mb-6 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-deep/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-champagne/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-ivory/30" />
            <span className="ml-3 font-body text-[11px] tracking-widest text-ivory-muted">
              gift.sh
            </span>
          </div>

          <div className="min-h-[220px] space-y-3 font-mono text-sm leading-relaxed text-ivory-muted md:text-[15px]">
            {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
              <motion.p
                key={line.text}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className={i === BOOT_LINES.length - 1 ? 'text-champagne-soft' : ''}
              >
                <span className="mr-2 text-rose/70">›</span>
                {line.text}
              </motion.p>
            ))}

            <AnimatePresence>
              {showName && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="pt-2 font-display text-3xl text-gradient md:text-4xl"
                >
                  {herName}
                  <span className="ml-2 text-rose-bright">♥</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {showButton && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex justify-center"
            >
              <button
                type="button"
                onClick={handleOpen}
                className="group relative overflow-hidden rounded-full border border-rose/40 bg-gradient-to-r from-rose/20 via-champagne/10 to-rose/20 px-10 py-4 font-body text-sm tracking-[0.22em] text-ivory uppercase shadow-[0_0_40px_rgba(212,160,168,0.15)] transition-all hover:border-rose/70 hover:shadow-[0_0_60px_rgba(212,160,168,0.28)]"
              >
                <span className="relative z-10">Open Your Gift ♥</span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
