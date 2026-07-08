import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'

export default function CTASection() {
  const { t } = useTranslation()

  return (
    <section className="relative py-16 sm:py-24 md:py-28 overflow-hidden bg-navy-800">
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(201,162,75,0.16),_transparent_65%)] pointer-events-none" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-6 text-center">
        <h2 className="font-display italic text-2xl sm:text-3xl md:text-4xl text-pearl mb-4 sm:mb-5">{t('cta.title')}</h2>
        <p className="text-sm sm:text-base text-pearl/65 mb-7 sm:mb-10 max-w-xl mx-auto">{t('cta.body')}</p>
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
          <Link to="/products" className="btn-primary w-full sm:w-auto">
            {t('cta.browse')}
          </Link>
          <a
            href="https://wa.me/21624221225"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-pearl/25 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-pearl hover:border-[#25D366] hover:text-[#25D366] transition-all"
          >
            <MessageCircle className="h-4 w-4" /> {t('cta.whatsapp')}
          </a>
        </div>
      </div>
    </section>
  )
}
