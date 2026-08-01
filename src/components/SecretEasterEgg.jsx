import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SEQUENCE = [
  { type: 'cmd', text: '$ whoami' },
  { type: 'out', text: 'Gift' },
  { type: 'cmd', text: '$ find happiness' },
  { type: 'out', text: 'Searching...' },
  { type: 'out', text: 'Found:' },
  { type: 'special', text: 'NAME' },
  { type: 'cmd', text: '$ relationship status' },
  { type: 'out', text: 'Active' },
  { type: 'out', text: 'Building...' },
  { type: 'out', text: 'Forever improving...' },
]

export default function SecretEasterEgg({ open, onClose, herName }) {
  const [lines, setLines] = useState([])

  useEffect(() => {
    if (!open) {
      setLines([])
      return undefined
    }

    let i = 0
    const id = setInterval(() => {
      if (i >= SEQUENCE.length) {
        clearInterval(id)
        return
      }
      const item = SEQUENCE[i]
      const text =
        item.type === 'special' ? `${herName} ♥` : item.text
      setLines((prev) => [...prev, { ...item, text }])
      i += 1
    }, 550)

    return () => clearInterval(id)
  }, [open, herName])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-ivory/10 bg-[#0c0a0e] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Close"
                  onClick={onClose}
                  className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90"
                />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                <span className="ml-3 font-mono text-[11px] text-ivory-muted">
                  secret-terminal
                </span>
              </div>
              <span className="font-body text-[10px] tracking-widest text-ivory-muted uppercase">
                Esc to close
              </span>
            </div>

            <div className="min-h-[280px] space-y-2 p-5 font-mono text-sm">
              <p className="mb-4 text-[11px] text-ivory-muted/60">
                Hidden developer surprise unlocked
              </p>
              {lines.map((line, idx) => (
                <motion.p
                  key={`${line.text}-${idx}`}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={
                    line.type === 'cmd'
                      ? 'text-champagne-soft'
                      : line.type === 'special'
                        ? 'font-display text-2xl text-gradient'
                        : 'text-ivory-muted'
                  }
                >
                  {line.text}
                </motion.p>
              ))}
              {lines.length < SEQUENCE.length && (
                <span className="inline-block text-rose cursor-blink" />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
