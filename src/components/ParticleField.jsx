import { useMemo } from 'react'
import { motion } from 'framer-motion'

export default function ParticleField({ active = true, count = 36 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        top: `${(i * 53) % 100}%`,
        size: 1 + (i % 3),
        duration: 8 + (i % 10),
        delay: (i % 7) * 0.4,
        opacity: 0.15 + (i % 5) * 0.08,
        color: i % 3 === 0 ? '#d4a0a8' : i % 3 === 1 ? '#c9b896' : '#f3eee8',
      })),
    [count],
  )

  if (!active) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="glow-orb absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-rose-deep/20 blur-3xl" />
      <div className="glow-orb absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-champagne/10 blur-3xl [animation-delay:2s]" />
      <div className="glow-orb absolute bottom-1/4 left-1/3 h-80 w-80 rounded-full bg-rose/10 blur-3xl [animation-delay:4s]" />

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -24, 0],
            x: [0, 8, 0],
            opacity: [p.opacity * 0.4, p.opacity, p.opacity * 0.4],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
