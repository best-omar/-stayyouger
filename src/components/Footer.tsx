import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MessageCircle, Instagram, Music2, MapPin, Mail, Phone } from 'lucide-react'
import omarsoftLogo from '@/assets/brand/omarsoft-logo.jpg'

const ECOSYSTEM_LINKS = {
  landing: 'https://solutionsnetjlidi-dotcom.github.io/omarstore/',
  // Real MyLifestyle Network ordering link (BestOmar's sponsor/referral link) —
  // this is where visitors actually place orders, since this showcase site
  // never displays prices or a cart.
  order: 'https://mylifestylenet.com/home/productsharing/181?SponsorId=359055',
}

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-16 sm:mt-24 border-t border-ink/10 dark:border-pearl/10 bg-pearl dark:bg-void">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8 py-12 sm:py-16 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full ring-2 ring-gold-400/50">
              <img src={omarsoftLogo} alt="OmarSoft" className="h-full w-full object-cover" />
            </span>
            <span className="font-display italic text-lg text-ink dark:text-pearl">{t('brand.name')}</span>
          </div>
          <p className="text-sm text-ink/60 dark:text-pearl/60 mb-1">{t('brand.by')}</p>
          <p className="eyebrow">{t('footer.tagline')}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink dark:text-pearl mb-4">{t('footer.quick_links')}</h4>
          <ul className="space-y-2.5 text-sm text-ink/65 dark:text-pearl/65">
            <li><Link to="/products" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{t('nav.products')}</Link></li>
            <li><Link to="/categories" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{t('nav.categories')}</Link></li>
            <li><Link to="/about" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{t('nav.about')}</Link></li>
            <li><Link to="/contact" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{t('nav.contact')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink dark:text-pearl mb-4">{t('footer.our_network')}</h4>
          <ul className="space-y-2.5 text-sm text-ink/65 dark:text-pearl/65">
            <li><a href={ECOSYSTEM_LINKS.landing} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">OmarSoft · BestOmar</a></li>
            <li><a href={ECOSYSTEM_LINKS.order} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{t('footer.wellness_store')}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink dark:text-pearl mb-4">{t('contact.info_title')}</h4>
          <ul className="space-y-3 text-sm text-ink/65 dark:text-pearl/65">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-gold-500" />{t('contact.address')}</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-gold-500" />+216 54 421 123</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-gold-500" /><span className="break-all">solutionsnetjlidi@gmail.com</span></li>
          </ul>
          <div className="flex items-center gap-3 mt-5">
            <a href="https://wa.me/21624221225" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full glass-panel hover:text-[#25D366] transition-colors">
              <MessageCircle className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full glass-panel hover:text-gold-500 transition-colors">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="TikTok" className="flex h-9 w-9 items-center justify-center rounded-full glass-panel hover:text-gold-500 transition-colors">
              <Music2 className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-ink/10 dark:border-pearl/10 py-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink/50 dark:text-pearl/50">
          <p>© {year} OmarSoft · Jlidi Network Solutions. {t('footer.rights')}</p>
          <p>{t('footer.made_with')} — Djerba, Tunisie</p>
        </div>
      </div>
    </footer>
  )
}
