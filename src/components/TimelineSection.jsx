import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'

export default function TimelineSection({ month, year }) {
  return (
    <SectionWrapper id="beginning" narrow>
      <p className="mb-4 font-body text-[11px] tracking-[0.35em] text-champagne uppercase">
        Chapter One
      </p>
      <h2 className="font-display text-4xl text-ivory md:text-5xl">
        Where It Started
      </h2>

      <div className="relative mt-16 pl-8 md:pl-10">
        <div className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-rose/60 via-champagne/30 to-transparent" />

        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full bg-rose shadow-[0_0_16px_rgba(212,160,168,0.6)]"
        />

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="glass rounded-2xl p-8 md:p-10"
        >
          <p className="font-body text-xs tracking-[0.3em] text-rose uppercase">
            {month} {year}
          </p>
          <p className="mt-5 font-display text-2xl leading-snug text-ivory md:text-3xl">
            Every beautiful story starts with a first page.
            <br />
            <span className="text-rose-bright">Ours started here.</span>
          </p>
          <p className="mt-6 font-body text-sm leading-relaxed text-ivory-muted md:text-base">
            Not a lifetime of memories yet — just the beginning of something
            that already feels meaningful. A January that quietly changed
            everything.
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
