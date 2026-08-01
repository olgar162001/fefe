import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function MusicPlayer({ src, title, playing, onPlayingChange }) {
  const audioRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.play().catch(() => {
        onPlayingChange(false)
      })
    } else {
      audio.pause()
    }
  }, [playing, onPlayingChange])

  if (failed) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="fixed bottom-5 right-5 z-50"
    >
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="auto"
        onCanPlay={() => setReady(true)}
        onError={() => setFailed(true)}
      />

      <button
        type="button"
        onClick={() => onPlayingChange(!playing)}
        disabled={!ready && !failed}
        className="glass group flex items-center gap-3 rounded-full py-2.5 pr-5 pl-2.5 text-left transition-colors hover:border-rose/40"
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose/20 text-rose-bright">
          {playing ? <PauseIcon /> : <PlayIcon />}
        </span>
        <span>
          <span className="block font-body text-[10px] tracking-[0.2em] text-ivory-muted uppercase">
            {playing ? 'Now playing' : 'Music'}
          </span>
          <span className="block max-w-[120px] truncate font-display text-sm text-ivory">
            {title}
          </span>
        </span>
        {playing && (
          <span className="ml-1 flex h-3 items-end gap-0.5" aria-hidden>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-0.5 rounded-full bg-rose"
                animate={{ height: [4, 12, 4] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </span>
        )}
      </button>
    </motion.div>
  )
}

function PlayIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
      <path d="M3 1.5v9l8-4.5L3 1.5z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
      <rect x="2.5" y="2" width="2.5" height="8" rx="0.5" />
      <rect x="7" y="2" width="2.5" height="8" rx="0.5" />
    </svg>
  )
}
