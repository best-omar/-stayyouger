import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Hero3D from '@/three/Hero3D'

export default function HeroSection() {
  const { t } = useTranslation()

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-void via-navy-800 to-navy-700">
      {/* ambient texture */}
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,162,75,0.14),_transparent_60%)] pointer-events-none" />

      <Hero3D />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-6 md:px-8 pt-20 sm:pt-24">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-widest2 uppercase text-gold-400 mb-4 sm:mb-5 break-words"
          >
            {t('hero.eyebrow')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display italic text-3xl sm:text-5xl md:text-6xl leading-[1.12] sm:leading-[1.08] text-pearl mb-5 sm:mb-6"
          >
            {t('hero.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-pearl/70 mb-7 sm:mb-9 max-w-lg"
          >
            {t('hero.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-3 sm:gap-4"
          >
            <Link to="/products" className="btn-primary">
              {t('hero.cta_primary')}
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-pearl/25 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold tracking-wide text-pearl transition-all duration-300 hover:border-gold-400 hover:text-gold-400"
            >
              {t('hero.cta_secondary')}
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="safe-bottom absolute inset-x-0 flex flex-col items-center gap-2 text-pearl/50 z-10"
      >
        <span className="text-[10px] sm:text-[11px] font-mono tracking-widest2 uppercase">{t('hero.scroll')}</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </section>
  )
}
