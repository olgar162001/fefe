import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'

export default function PhotoGallery({ photos }) {
  if (!photos?.length) return null

  return (
    <SectionWrapper id="photos">
      <div className="mb-12 max-w-xl">
        <p className="mb-4 font-body text-[11px] tracking-[0.35em] text-champagne uppercase">
          Moments
        </p>
        <h2 className="font-display text-4xl text-ivory md:text-5xl">
          A few frames from us
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {photos.map((photo, index) => (
          <motion.figure
            key={photo.src}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className="group overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-lift">
              <img
                src={photo.src}
                alt={photo.caption || 'A moment together'}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            </div>
            {photo.caption && (
              <figcaption className="mt-3 font-display text-lg italic text-ivory-muted">
                {photo.caption}
              </figcaption>
            )}
          </motion.figure>
        ))}
      </div>
    </SectionWrapper>
  )
}
