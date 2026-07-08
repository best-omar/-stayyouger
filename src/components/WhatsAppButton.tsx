import { MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

// BestOmar's WhatsApp number, reused from the existing OmarSoft landing page.
const WHATSAPP_NUMBER = '21624221225'

export default function WhatsAppButton() {
  const { t, i18n } = useTranslation()
  const defaultMessage = {
    fr: "Bonjour, je m'intéresse aux produits MyWorld Products.",
    en: "Hello, I'm interested in MyWorld Products.",
    ar: 'مرحباً، أنا مهتم بمنتجات MyWorld Products.',
  }[i18n.language as 'fr' | 'en' | 'ar'] ?? "Bonjour, je m'intéresse aux produits MyWorld Products."

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMessage)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('common.whatsapp')}
      title={t('common.whatsapp')}
      className="fixed safe-bottom rtl:right-4 sm:rtl:right-6 ltr:left-4 sm:ltr:left-6 z-40 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-glass transition-transform hover:-translate-y-1 hover:shadow-goldGlow"
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" strokeWidth={1.2} />
    </a>
  )
}
