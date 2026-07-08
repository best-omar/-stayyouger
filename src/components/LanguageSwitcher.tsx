import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Globe, Check } from 'lucide-react'
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '@/i18n'

const LABELS: Record<SupportedLanguage, { flag: string; label: string }> = {
  fr: { flag: '🇫🇷', label: 'Français' },
  en: { flag: '🇬🇧', label: 'English' },
  ar: { flag: '🇹🇳', label: 'العربية' },
}

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = (i18n.language?.slice(0, 2) as SupportedLanguage) || 'fr'

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={t('common.language')}
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink/80 dark:text-pearl/80 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
      >
        <Globe className="h-4 w-4" />
        <span>{LABELS[current].flag}</span>
      </button>

      {open && (
        <div className="absolute rtl:left-0 ltr:right-0 mt-2 w-40 overflow-hidden rounded-2xl glass-panel py-1.5 shadow-glass z-50">
          {SUPPORTED_LANGUAGES.map((lng) => (
            <button
              key={lng}
              onClick={() => {
                i18n.changeLanguage(lng)
                setOpen(false)
              }}
              className="flex w-full items-center justify-between px-4 py-2.5 text-sm text-ink dark:text-pearl hover:bg-gold-500/10 transition-colors"
            >
              <span className="flex items-center gap-2">
                <span>{LABELS[lng].flag}</span>
                <span>{LABELS[lng].label}</span>
              </span>
              {current === lng && <Check className="h-4 w-4 text-gold-500" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
