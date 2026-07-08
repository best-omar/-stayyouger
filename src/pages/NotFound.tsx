import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-display italic text-7xl text-gold-500 mb-4">404</p>
      <h1 className="section-title mb-4">Page introuvable</h1>
      <p className="text-ink/60 dark:text-pearl/60 mb-8 max-w-sm">
        Cette page n'existe pas ou a été déplacée.
      </p>
      <Link to="/" className="btn-primary">
        {t('nav.home')}
      </Link>
    </div>
  )
}
