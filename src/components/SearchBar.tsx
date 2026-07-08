import { Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface Props {
  value: string
  onChange: (v: string) => void
}

export default function SearchBar({ value, onChange }: Props) {
  const { t } = useTranslation()
  return (
    <div className="relative flex-1">
      <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 rtl:right-4 ltr:left-4 h-4 w-4 text-ink/40 dark:text-pearl/40" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t('products.search_placeholder')}
        className="w-full rounded-full border border-ink/10 dark:border-pearl/15 bg-white dark:bg-navy-800/60 rtl:pr-11 rtl:pl-11 ltr:pl-11 ltr:pr-11 py-3.5 text-sm text-ink dark:text-pearl placeholder:text-ink/40 dark:placeholder:text-pearl/40 focus:border-gold-500 outline-none transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear"
          className="absolute top-1/2 -translate-y-1/2 rtl:left-4 ltr:right-4 text-ink/40 dark:text-pearl/40 hover:text-gold-500"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
