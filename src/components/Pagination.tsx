import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface Props {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  const { t, i18n } = useTranslation()
  if (totalPages <= 1) return null
  const isRtl = i18n.dir() === 'rtl'
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft
  const NextIcon = isRtl ? ChevronLeft : ChevronRight

  return (
    <nav className="flex items-center justify-center gap-2 sm:gap-3 mt-10 sm:mt-12" aria-label="Pagination">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label={t('products.prev')}
        className="flex items-center gap-1.5 rounded-full border border-ink/10 dark:border-pearl/15 px-3 sm:px-4 py-2.5 text-sm font-medium text-ink/75 dark:text-pearl/75 disabled:opacity-30 hover:border-gold-500 transition-colors"
      >
        <PrevIcon className="h-4 w-4" /> <span className="hidden sm:inline">{t('products.prev')}</span>
      </button>
      <span className="text-xs sm:text-sm font-mono text-ink/60 dark:text-pearl/60 whitespace-nowrap">
        {t('products.page', { current: page, total: totalPages })}
      </span>
      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        aria-label={t('products.next')}
        className="flex items-center gap-1.5 rounded-full border border-ink/10 dark:border-pearl/15 px-3 sm:px-4 py-2.5 text-sm font-medium text-ink/75 dark:text-pearl/75 disabled:opacity-30 hover:border-gold-500 transition-colors"
      >
        <span className="hidden sm:inline">{t('products.next')}</span> <NextIcon className="h-4 w-4" />
      </button>
    </nav>
  )
}
