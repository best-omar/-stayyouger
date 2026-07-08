import { useTranslation } from 'react-i18next'
import type { Category, CategoryId } from '@/types'

interface Props {
  categories: Category[]
  active: CategoryId | 'all'
  onChange: (id: CategoryId | 'all') => void
}

export default function CategoryFilter({ categories, active, onChange }: Props) {
  const { t } = useTranslation()

  return (
    <div className="chip-scroller">
      <button
        onClick={() => onChange('all')}
        className={`shrink-0 whitespace-nowrap rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
          active === 'all'
            ? 'bg-navy-700 dark:bg-gold-500 text-pearl dark:text-ink border-transparent'
            : 'border-ink/10 dark:border-pearl/15 text-ink/70 dark:text-pearl/70 hover:border-gold-500'
        }`}
      >
        {t('products.all_categories')}
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`shrink-0 whitespace-nowrap rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
            active === cat.id
              ? 'bg-navy-700 dark:bg-gold-500 text-pearl dark:text-ink border-transparent'
              : 'border-ink/10 dark:border-pearl/15 text-ink/70 dark:text-pearl/70 hover:border-gold-500'
          }`}
        >
          {t(`categories.${cat.id}`)}
        </button>
      ))}
    </div>
  )
}
