import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'

export default function FutureSection({ moments }) {
  return (
    <SectionWrapper id="future">
      <div className="mb-14 max-w-2xl">
        <p className="mb-4 font-body text-[11px] tracking-[0.35em] text-champagne uppercase">
          Memories We Will Create
        </p>
        <h2 className="font-display text-4xl text-ivory md:text-5xl">
          Looking ahead, not behind
        </h2>
        <p className="mt-5 font-body text-base leading-relaxed text-ivory-muted">
          We are still writing our story, and I can&apos;t wait to see the
          chapters ahead.
        </p>
      </div>

      <ul className="space-y-4">
        {moments.map((moment, index) => (
          <motion.li
            key={moment.label}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.65,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex items-baseline gap-6 border-b border-ivory/8 py-5 last:border-0"
          >
            <span className="font-mono text-xs text-rose/50 tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex-1">
              <p className="font-display text-2xl text-ivory transition-colors group-hover:text-rose-bright md:text-3xl">
                {moment.label}
              </p>
              <p className="mt-1 font-body text-sm text-ivory-muted">
                {moment.detail}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </SectionWrapper>
  )
}
