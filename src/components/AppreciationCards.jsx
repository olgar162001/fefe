import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'

export default function AppreciationCards({ cards }) {
  return (
    <SectionWrapper id="special">
      <div className="mb-14 max-w-xl">
        <p className="mb-4 font-body text-[11px] tracking-[0.35em] text-champagne uppercase">
          Why You Are Special
        </p>
        <h2 className="font-display text-4xl text-ivory md:text-5xl">
          The things that make you, you
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {cards.map((card, index) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.7,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            className="group glass relative overflow-hidden rounded-2xl p-7 md:p-8"
          >
            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-rose/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
            <span className="font-mono text-xs text-rose/50">
              0{index + 1}
            </span>
            <h3 className="mt-4 font-display text-2xl text-ivory md:text-3xl">
              {card.title}
            </h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-ivory-muted md:text-[15px]">
              {card.text}
            </p>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  )
}
