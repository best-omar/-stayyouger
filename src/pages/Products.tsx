import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { SearchX } from 'lucide-react'
import catalog from '@/data/products.json'
import type { Product, CategoryId } from '@/types'
import type { SupportedLanguage } from '@/i18n'
import SEO from '@/components/SEO'
import SearchBar from '@/components/SearchBar'
import CategoryFilter from '@/components/CategoryFilter'
import ProductCard from '@/components/ProductCard'
import Pagination from '@/components/Pagination'

const PAGE_SIZE = 9

export default function Products() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.language?.slice(0, 2) as SupportedLanguage) || 'fr'
  const [searchParams, setSearchParams] = useSearchParams()

  const initialCategory = (searchParams.get('category') as CategoryId | null) ?? 'all'
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | 'all'>(initialCategory)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const param = searchParams.get('category') as CategoryId | null
    if (param) setCategory(param)
  }, [searchParams])

  const products = catalog.products as Product[]

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === 'all' || p.category === category
      const haystack = `${p.name[lang]} ${p.tagline[lang]} ${p.line} ${p.sku}`.toLowerCase()
      const matchesQuery = query.trim() === '' || haystack.includes(query.trim().toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [products, category, query, lang])

  useEffect(() => setPage(1), [query, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleCategoryChange(id: CategoryId | 'all') {
    setCategory(id)
    if (id === 'all') {
      searchParams.delete('category')
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ category: id }, { replace: true })
    }
  }

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 min-h-screen">
      <SEO title={t('seo.products_title')} />
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <div className="max-w-2xl mb-6 sm:mb-10">
          <p className="eyebrow mb-4">MyWorld Products</p>
          <h1 className="section-title mb-4">{t('products.title')}</h1>
          <p className="text-ink/60 dark:text-pearl/60">{t('products.subtitle')}</p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-6">
          <SearchBar value={query} onChange={setQuery} />
          <span className="text-sm font-mono text-ink/50 dark:text-pearl/50 whitespace-nowrap">
            {t(filtered.length === 1 ? 'products.results_one' : 'products.results_other', { count: filtered.length })}
          </span>
        </div>

        <div className="mb-8 sm:mb-12">
          <CategoryFilter categories={catalog.categories as any} active={category} onChange={handleCategoryChange} />
        </div>

        <AnimatePresence mode="wait">
          {pageItems.length > 0 ? (
            <motion.div
              key={`${category}-${query}-${page}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"
            >
              {pageItems.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center text-center py-24 gap-4"
            >
              <SearchX className="h-10 w-10 text-ink/30 dark:text-pearl/30" />
              <h3 className="font-display italic text-2xl text-ink dark:text-pearl">{t('products.no_results_title')}</h3>
              <p className="text-ink/55 dark:text-pearl/55 max-w-sm">{t('products.no_results_body')}</p>
              <button
                onClick={() => {
                  setQuery('')
                  handleCategoryChange('all')
                }}
                className="btn-secondary mt-2"
              >
                {t('products.clear_filters')}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </div>
  )
}
