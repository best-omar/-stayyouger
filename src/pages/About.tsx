import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Target, Eye, Gem } from 'lucide-react'
import SEO from '@/components/SEO'

export default function About() {
  const { t } = useTranslation()

  const pillars = [
    { icon: Target, title: t('about.mission_title'), body: t('about.mission_body') },
    { icon: Eye, title: t('about.vision_title'), body: t('about.vision_body') },
    { icon: Gem, title: t('about.values_title'), body: t('about.values_body') },
  ]

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 min-h-screen">
      <SEO title={t('seo.about_title')} />
      <div className="mx-auto max-w-4xl px-5 sm:px-6 md:px-8">
        <p className="eyebrow mb-4">{t('about.eyebrow')}</p>
        <h1 className="section-title mb-5 sm:mb-8">{t('about.title')}</h1>
        <div className="space-y-4 sm:space-y-5 text-ink/70 dark:text-pearl/70 leading-relaxed text-sm sm:text-base md:text-lg mb-8 sm:mb-16">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-16">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl sm:rounded-3xl border border-ink/10 dark:border-pearl/10 p-5 sm:p-7"
            >
              <p.icon className="h-7 w-7 text-gold-500 mb-4" strokeWidth={1.4} />
              <h3 className="font-display italic text-xl text-ink dark:text-pearl mb-2">{p.title}</h3>
              <p className="text-sm text-ink/60 dark:text-pearl/60 leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/contact" className="btn-primary">
            {t('about.cta')}
          </Link>
        </div>
      </div>
    </div>
  )
}
