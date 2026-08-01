import { useMemo } from 'react'
import { motion } from 'framer-motion'

const CODE_SNIPPETS = [
  'const love = true;',
  'while (together) { smile(); }',
  'return "you";',
  'heart.compile()',
  '∞',
]

export default function HeroSection({ herName, onReadLetter }) {
  const floatingBits = useMemo(
    () =>
      CODE_SNIPPETS.map((text, i) => ({
        text,
        x: i % 2 === 0 ? -40 - i * 8 : 40 + i * 6,
        y: 20 + i * 28,
        delay: 0.4 + i * 0.15,
        rotate: i % 2 === 0 ? -6 : 5,
      })),
    [],
  )

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28">
      <div className="pointer-events-none absolute inset-0">
        {floatingBits.map((bit) => (
          <motion.span
            key={bit.text}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{
              opacity: [0, 0.55, 0],
              y: [bit.y + 40, bit.y - 60],
              x: bit.x,
              rotate: bit.rotate,
            }}
            transition={{
              duration: 5.5,
              delay: bit.delay,
              repeat: Infinity,
              repeatDelay: 2,
              ease: 'easeInOut',
            }}
            className="absolute left-1/2 top-1/3 hidden font-mono text-xs text-rose/40 md:block"
          >
            {bit.text}
          </motion.span>
        ))}

        {[...Array(12)].map((_, i) => (
          <motion.span
            key={`star-${i}`}
            className="absolute h-1 w-1 rounded-full bg-champagne-soft"
            style={{
              left: `${10 + ((i * 17) % 80)}%`,
              top: `${15 + ((i * 23) % 70)}%`,
            }}
            animate={{
              opacity: [0.1, 0.8, 0.1],
              scale: [0.6, 1.2, 0.6],
            }}
            transition={{
              duration: 3 + (i % 4),
              delay: i * 0.25,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="mb-6 font-body text-[11px] tracking-[0.4em] text-champagne uppercase"
      >
        Every Line of Code Leads To You
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl text-center font-display text-5xl leading-[1.1] text-ivory md:text-7xl"
      >
        Happy Girlfriend&apos;s Day
        <span className="ml-2 text-rose-bright">♥</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.9 }}
        className="mt-6 max-w-md text-center font-body text-base font-light leading-relaxed text-ivory-muted md:text-lg"
      >
        Built with love, written with code, created only for you
        {herName ? ` — ${herName}` : ''}.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative mt-14 h-28 w-full max-w-sm"
      >
        <CodeToLight />
      </motion.div>

      <motion.button
        type="button"
        onClick={onReadLetter}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.7 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="mt-10 rounded-full border border-ivory/15 bg-ivory/5 px-8 py-3.5 font-body text-xs tracking-[0.25em] text-ivory uppercase backdrop-blur-md transition-colors hover:border-rose/40 hover:bg-rose/10"
      >
        Read a Letter
      </motion.button>
    </section>
  )
}

function CodeToLight() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <motion.div
        animate={{ opacity: [0.4, 0, 0.4], x: [-30, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute font-mono text-[10px] text-ivory-muted/60 md:text-xs"
      >
        {'{ love: true }'}
      </motion.div>
      <motion.div
        animate={{
          scale: [0.8, 1.15, 0.8],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex h-16 w-16 items-center justify-center"
      >
        <span className="absolute inset-0 rounded-full bg-rose/20 blur-xl" />
        <span className="relative font-display text-3xl text-rose-bright">♥</span>
      </motion.div>
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.2, 0.9] }}
        transition={{ duration: 2.8, repeat: Infinity, delay: 0.5 }}
        className="absolute right-8 top-4 h-1.5 w-1.5 rounded-full bg-champagne"
      />
      <motion.div
        animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.3, 0.8] }}
        transition={{ duration: 3.2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-6 left-10 h-1 w-1 rounded-full bg-ivory"
      />
    </div>
  )
}
