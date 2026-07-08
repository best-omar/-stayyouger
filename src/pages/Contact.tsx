import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MapPin, Mail, Phone, Clock, MessageCircle, Instagram, Music2 } from 'lucide-react'
import SEO from '@/components/SEO'

export default function Contact() {
  const { t } = useTranslation()
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = form.get('name')
    const email = form.get('email')
    const phone = form.get('phone')
    const message = form.get('message')
    const body = `Nom: ${name}\nEmail: ${email}\nTéléphone: ${phone}\n\nMessage:\n${message}`
    window.location.href = `mailto:solutionsnetjlidi@gmail.com?subject=${encodeURIComponent('Contact — MyWorld Products')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 min-h-screen">
      <SEO title={t('seo.contact_title')} />
      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-8">
        <p className="eyebrow mb-4">{t('contact.eyebrow')}</p>
        <h1 className="section-title mb-4">{t('contact.title')}</h1>
        <p className="text-sm sm:text-base text-ink/60 dark:text-pearl/60 max-w-xl mb-8 sm:mb-16">{t('contact.subtitle')}</p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12">
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input name="name" required placeholder={t('contact.form.name')} className="rounded-xl border border-ink/10 dark:border-pearl/15 bg-white dark:bg-navy-800/60 px-4 py-3.5 text-sm text-ink dark:text-pearl outline-none focus:border-gold-500" />
              <input name="email" type="email" required placeholder={t('contact.form.email')} className="rounded-xl border border-ink/10 dark:border-pearl/15 bg-white dark:bg-navy-800/60 px-4 py-3.5 text-sm text-ink dark:text-pearl outline-none focus:border-gold-500" />
              <input name="phone" placeholder={t('contact.form.phone')} className="rounded-xl border border-ink/10 dark:border-pearl/15 bg-white dark:bg-navy-800/60 px-4 py-3.5 text-sm text-ink dark:text-pearl outline-none focus:border-gold-500 md:col-span-2" />
              <textarea name="message" required rows={5} placeholder={t('contact.form.message_placeholder')} className="rounded-xl border border-ink/10 dark:border-pearl/15 bg-white dark:bg-navy-800/60 px-4 py-3.5 text-sm text-ink dark:text-pearl outline-none focus:border-gold-500 md:col-span-2" />
              <button type="submit" className="btn-primary md:col-span-2 justify-self-start">
                {t('contact.form.submit')}
              </button>
              {sent && <p className="md:col-span-2 text-sm text-teal-600 dark:text-teal-400">{t('contact.form.success')}</p>}
            </form>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl sm:rounded-3xl border border-ink/10 dark:border-pearl/10 p-5 sm:p-7 mb-6">
              <h2 className="font-display italic text-xl text-ink dark:text-pearl mb-5">{t('contact.info_title')}</h2>
              <ul className="space-y-4 text-sm text-ink/70 dark:text-pearl/70">
                <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-gold-500 shrink-0" />{t('contact.address')}</li>
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-gold-500 shrink-0" />+216 54 421 123</li>
                <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-gold-500 shrink-0" /><span className="break-all">solutionsnetjlidi@gmail.com</span></li>
                <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-gold-500 shrink-0" />{t('contact.hours')}</li>
              </ul>
              <div className="flex items-center gap-3 mt-6">
                <a href="https://wa.me/21624221225" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full glass-panel hover:text-[#25D366] transition-colors">
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full glass-panel hover:text-gold-500 transition-colors">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#" aria-label="TikTok" className="flex h-10 w-10 items-center justify-center rounded-full glass-panel hover:text-gold-500 transition-colors">
                  <Music2 className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-ink/10 dark:border-pearl/10 h-56 sm:h-64">
              <iframe
                title="OmarSoft — Djerba Midoun, Tunisie"
                src="https://www.google.com/maps?q=Djerba+Midoun+Tunisie&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
