import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function BackToTop() {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 640)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('common.backToTop')}
      title={t('common.backToTop')}
      className="fixed safe-bottom rtl:left-4 sm:rtl:left-6 ltr:right-4 sm:ltr:right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full glass-panel text-ink dark:text-pearl shadow-glass transition-transform hover:-translate-y-1"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  )
}
