import { useTranslation } from 'react-i18next'
import catalog from '@/data/products.json'
import type { Product } from '@/types'
import ProductCard from '@/components/ProductCard'

export default function PopularProducts() {
  const { t } = useTranslation()
  const popular = (catalog.products as Product[]).filter((p) => p.popular).slice(0, 4)

  return (
    <section className="py-16 sm:py-24 md:py-32 bg-pearl dark:bg-ink">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <div className="max-w-xl mb-8 sm:mb-14">
          <p className="eyebrow mb-4">{t('popular.subtitle')}</p>
          <h2 className="section-title">{t('popular.title')}</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {popular.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
