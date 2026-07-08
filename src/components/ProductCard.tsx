import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import type { Product } from '@/types'
import type { SupportedLanguage } from '@/i18n'
import { getProductPhoto } from '@/utils/productImage'
import { ORDER_URL } from '@/utils/links'

interface Props {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { t, i18n } = useTranslation()
  const lang = (i18n.language?.slice(0, 2) as SupportedLanguage) || 'fr'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.3) }}
      className="flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-white dark:bg-navy-800/60 border border-ink/5 dark:border-pearl/10 shadow-sm hover:shadow-glass transition-all duration-300 hover:-translate-y-1.5 h-full"
    >
      <Link to={`/products/${product.id}`} className="group flex flex-col flex-1">
        <div className="relative aspect-square overflow-hidden bg-mist dark:bg-navy-900">
          <img
            src={getProductPhoto(product)}
            alt={product.name[lang]}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-2 sm:top-3 rtl:right-2 sm:rtl:right-3 ltr:left-2 sm:ltr:left-3 flex flex-col gap-1 sm:gap-1.5">
            {product.popular && (
              <span className="rounded-full bg-gold-500 px-2 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-ink shadow">
                {t('products.popular_badge')}
              </span>
            )}
            {product.kit && (
              <span className="rounded-full bg-teal-500 px-2 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-pearl shadow">
                {t('products.kit_badge')}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-5 pb-2 sm:pb-3">
          <span className="font-mono text-[9px] sm:text-[10px] tracking-wide sm:tracking-widest2 uppercase text-gold-600 dark:text-gold-400 mb-1 sm:mb-1.5">
            {product.line}
          </span>
          <h3 className="font-display italic text-base sm:text-xl text-ink dark:text-pearl mb-1 sm:mb-2 leading-snug line-clamp-2">
            {product.name[lang]}
          </h3>
          <p className="hidden sm:block text-sm text-ink/60 dark:text-pearl/60 line-clamp-2 mb-4 flex-1">
            {product.tagline[lang]}
          </p>
          <span className="hidden sm:inline text-sm font-semibold text-navy-700 dark:text-gold-400 group-hover:underline underline-offset-4">
            {t('products.view_details')} →
          </span>
        </div>
      </Link>

      {/* Prominent, high-contrast CTA — deliberately separate from the card
          link above so it reads as its own tappable action. */}
      <div className="px-3 sm:px-5 pb-3 sm:pb-5 pt-1 sm:pt-2">
        <a
          href={ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-3 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-ink shadow-md transition-all duration-300 hover:shadow-goldGlow hover:-translate-y-0.5 hover:from-gold-400 hover:to-gold-500 animate-cta-pulse"
        >
          <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
          {t('products.order_now')}
        </a>
      </div>
    </motion.div>
  )
}
