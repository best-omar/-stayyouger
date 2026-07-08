import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import catalog from '@/data/products.json'

export default function CompanyIntro() {
  const { t } = useTranslation()
  const productCount = catalog.products.length
  const categoryCount = catalog.categories.length

  const stats = [
    { value: `${productCount}+`, label: t('intro.stat_products') },
    { value: categoryCount, label: t('intro.stat_categories') },
    { value: 3, label: t('intro.stat_languages') },
  ]

  return (
    <section className="relative py-16 sm:py-24 md:py-32 bg-pearl dark:bg-ink">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 md:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4"
        >
          {t('intro.eyebrow')}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="section-title mb-6"
        >
          {t('intro.title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-sm sm:text-base md:text-lg text-ink/65 dark:text-pearl/65 max-w-2xl mx-auto leading-relaxed"
        >
          {t('intro.body')}
        </motion.p>

        <div className="mt-8 sm:mt-14 grid grid-cols-3 gap-3 sm:gap-6 max-w-md mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.07 }}
            >
              <div className="font-display italic text-2xl sm:text-4xl text-gold-600 dark:text-gold-400">{s.value}</div>
              <div className="text-xs uppercase tracking-wide text-ink/50 dark:text-pearl/50 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
