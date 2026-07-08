import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Wind, Leaf, Flower2, ArrowRight } from 'lucide-react'
import catalog from '@/data/products.json'
import type { Category, CategoryId } from '@/types'

const ICONS: Record<string, typeof Sparkles> = {
  sparkles: Sparkles,
  wind: Wind,
  leaf: Leaf,
  flower: Flower2,
}

const CARD_STYLES: Record<Category['color'], string> = {
  gold: 'from-gold-500/15 to-transparent text-gold-600 dark:text-gold-400',
  teal: 'from-teal-500/15 to-transparent text-teal-600 dark:text-teal-400',
  navy: 'from-navy-500/15 to-transparent text-navy-600 dark:text-navy-300',
}

export default function CategoriesSection() {
  const { t } = useTranslation()
  const categories = catalog.categories as Category[]

  function countFor(id: CategoryId) {
    return catalog.products.filter((p) => p.category === id).length
  }

  return (
    <section className="py-16 sm:py-24 md:py-32 bg-mist dark:bg-navy-900">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <div className="max-w-xl mb-8 sm:mb-14">
          <p className="eyebrow mb-3 sm:mb-4">{t('categories.subtitle')}</p>
          <h2 className="section-title">{t('categories.title')}</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {categories.map((cat, i) => {
            const Icon = ICONS[cat.icon] ?? Sparkles
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
              >
                <Link
                  to={`/products?category=${cat.id}`}
                  className={`group flex h-full flex-col justify-between rounded-2xl sm:rounded-3xl bg-gradient-to-br ${CARD_STYLES[cat.color]} bg-white dark:bg-navy-800/60 border border-ink/5 dark:border-pearl/10 p-4 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glass`}
                >
                  <div>
                    <Icon className="h-6 w-6 sm:h-8 sm:w-8 mb-2.5 sm:mb-5" strokeWidth={1.4} />
                    <h3 className="font-display italic text-lg sm:text-2xl text-ink dark:text-pearl mb-1 sm:mb-2">
                      {t(`categories.${cat.id}`)}
                    </h3>
                    <p className="hidden sm:block text-sm text-ink/60 dark:text-pearl/60 leading-relaxed">
                      {t(`categories.${cat.id}_desc`)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-3 sm:mt-8">
                    <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wide text-ink/45 dark:text-pearl/45">
                      {t(countFor(cat.id) === 1 ? 'categories.count_one' : 'categories.count_other', { count: countFor(cat.id) })}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 rtl:rotate-180 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
