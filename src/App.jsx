import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { giftConfig } from './config/giftConfig'
import IntroLoader from './components/IntroLoader'
import HeroSection from './components/HeroSection'
import LoveLetter from './components/LoveLetter'
import FinalReveal from './components/FinalReveal'
import SecretEasterEgg from './components/SecretEasterEgg'
import MusicPlayer from './components/MusicPlayer'
import ParticleField from './components/ParticleField'

export default function App() {
  const [phase, setPhase] = useState('intro') // intro | gift | letter | final
  const [showEasterEgg, setShowEasterEgg] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault()
        setShowEasterEgg(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openGift = () => {
    setPhase('gift')
    setMusicPlaying(true)
  }

  return (
    <div className="relative min-h-screen ambient-bg text-ivory">
      <ParticleField active={phase !== 'intro'} />

      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <motion.div
            key="intro"
            exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <IntroLoader onOpen={openGift} herName={giftConfig.herName} />
          </motion.div>
        )}

        {phase === 'gift' && (
          <motion.div
            key="gift"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <HeroSection
              herName={giftConfig.herName}
              onReadLetter={() => setPhase('letter')}
            />
          </motion.div>
        )}

        {phase === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="relative z-10"
          >
            <LoveLetter
              letter={giftConfig.letter}
              onContinue={() => setPhase('final')}
            />
          </motion.div>
        )}

        {phase === 'final' && (
          <motion.div
            key="final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <FinalReveal herName={giftConfig.herName} />
          </motion.div>
        )}
      </AnimatePresence>

      {phase !== 'intro' && giftConfig.musicUrl && (
        <MusicPlayer
          src={giftConfig.musicUrl}
          title={giftConfig.musicTitle}
          playing={musicPlaying}
          onPlayingChange={setMusicPlaying}
        />
      )}

      <SecretEasterEgg
        open={showEasterEgg}
        onClose={() => setShowEasterEgg(false)}
        herName={giftConfig.herName}
      />
    </div>
  )
}
