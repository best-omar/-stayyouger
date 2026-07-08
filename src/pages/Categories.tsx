import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Wind, Leaf, Flower2, ArrowRight } from 'lucide-react'
import catalog from '@/data/products.json'
import type { Category, CategoryId, Product } from '@/types'
import type { SupportedLanguage } from '@/i18n'
import SEO from '@/components/SEO'
import { getProductPhoto } from '@/utils/productImage'

const ICONS: Record<string, typeof Sparkles> = {
  sparkles: Sparkles,
  wind: Wind,
  leaf: Leaf,
  flower: Flower2,
}

export default function Categories() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.language?.slice(0, 2) as SupportedLanguage) || 'fr'
  const categories = catalog.categories as Category[]
  const products = catalog.products as Product[]

  function productsFor(id: CategoryId) {
    return products.filter((p) => p.category === id)
  }

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 min-h-screen">
      <SEO title={t('seo.categories_title')} />
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <div className="max-w-2xl mb-8 sm:mb-16">
          <p className="eyebrow mb-4">MyWorld Products</p>
          <h1 className="section-title mb-4">{t('categories_page.title')}</h1>
          <p className="text-ink/60 dark:text-pearl/60">{t('categories_page.subtitle')}</p>
        </div>

        <div className="space-y-12 sm:space-y-20">
          {categories.map((cat, ci) => {
            const Icon = ICONS[cat.icon] ?? Sparkles
            const items = productsFor(cat.id).slice(0, 4)
            return (
              <motion.section
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-5 sm:mb-8">
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-gold-500/10 text-gold-600 dark:text-gold-400">
                      <Icon className="h-6 w-6" strokeWidth={1.4} />
                    </span>
                    <div>
                      <h2 className="font-display italic text-lg sm:text-2xl md:text-3xl text-ink dark:text-pearl">{t(`categories.${cat.id}`)}</h2>
                      <p className="text-sm text-ink/55 dark:text-pearl/55">{t(`categories.${cat.id}_desc`)}</p>
                    </div>
                  </div>
                  <Link
                    to={`/products?category=${cat.id}`}
                    className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 dark:text-gold-400 hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    {t('categories.viewAll')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  {items.map((p) => (
                    <Link
                      key={p.id}
                      to={`/products/${p.id}`}
                      className="group rounded-2xl overflow-hidden bg-white dark:bg-navy-800/60 border border-ink/5 dark:border-pearl/10 hover:shadow-glass transition-all hover:-translate-y-1"
                    >
                      <div className="aspect-square overflow-hidden bg-mist dark:bg-navy-900">
                        <img src={getProductPhoto(p)} alt={p.name[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-medium text-ink/85 dark:text-pearl/85 line-clamp-1">{p.name[lang]}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
