import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'

export default function DeveloperTerminal({ herName }) {
  const [step, setStep] = useState(0)
  const [started, setStarted] = useState(false)
  const [codeShown, setCodeShown] = useState('')

  const codeObject = useMemo(
    () => `const girlfriend = {
  name: "${herName}",
  happiness: Infinity,
  importance: "Very High",
  status: "My Favorite Person"
};`,
    [herName],
  )

  useEffect(() => {
    if (!started) return undefined
    let i = 0
    const typeId = setInterval(() => {
      i += 1
      setCodeShown(codeObject.slice(0, i))
      if (i >= codeObject.length) clearInterval(typeId)
    }, 16)

    const timers = [
      setTimeout(() => setStep(1), 900),
      setTimeout(() => setStep(2), 1900),
      setTimeout(() => setStep(3), 2900),
      setTimeout(() => setStep(4), 3900),
      setTimeout(() => setStep(5), 5000),
    ]

    return () => {
      clearInterval(typeId)
      timers.forEach(clearTimeout)
    }
  }, [started, codeObject])

  return (
    <SectionWrapper id="developer">
      <div className="mb-12 max-w-xl">
        <p className="mb-4 font-body text-[11px] tracking-[0.35em] text-champagne uppercase">
          Developer Love
        </p>
        <h2 className="font-display text-4xl text-ivory md:text-5xl">
          Written in a language only the heart compiles
        </h2>
      </div>

      <motion.div
        onViewportEnter={() => setStarted(true)}
        viewport={{ once: true, amount: 0.35 }}
        className="overflow-hidden rounded-2xl border border-ivory/10 bg-[#0e0c10] shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          <span className="ml-3 font-mono text-[11px] text-ivory-muted">
            relationship.js
          </span>
        </div>

        <div className="grid gap-0 md:grid-cols-2">
          <div className="border-b border-white/5 p-5 font-mono text-[12px] leading-relaxed text-ivory-muted md:border-r md:border-b-0 md:p-7 md:text-[13px]">
            <pre
              className={`whitespace-pre-wrap text-ivory-muted ${
                started && codeShown.length < codeObject.length
                  ? 'cursor-blink'
                  : ''
              }`}
            >
              {codeShown}
            </pre>
          </div>

          <div className="flex min-h-[220px] flex-col justify-center gap-3 p-5 font-mono text-[12px] md:p-7 md:text-[13px]">
            {step >= 1 && (
              <LogLine>
                <span className="text-champagne">›</span> Compiling
                relationship...
              </LogLine>
            )}
            {step >= 2 && (
              <LogLine>
                <span className="text-champagne">›</span> Checking
                compatibility...
              </LogLine>
            )}
            {step >= 3 && (
              <LogLine>
                <span className="text-rose">›</span>{' '}
                <span className="text-rose-bright">No bugs found ♥</span>
              </LogLine>
            )}
            {step >= 4 && (
              <LogLine>
                <span className="text-champagne">›</span> Output:
              </LogLine>
            )}

            <AnimatePresence>
              {step >= 5 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="mt-2 font-display text-2xl leading-snug text-gradient md:text-3xl"
                >
                  You make my life happier —
                  <br />
                  and this is only the beginning.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

function LogLine({ children }) {
  return (
    <motion.p
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="text-ivory-muted"
    >
      {children}
    </motion.p>
  )
}
