import { useMemo, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { MessageCircle, ChevronLeft, ArrowRight, ShoppingBag } from 'lucide-react'
import catalog from '@/data/products.json'
import type { Product } from '@/types'
import type { SupportedLanguage } from '@/i18n'
import { getProductPhoto } from '@/utils/productImage'
import SEO from '@/components/SEO'
import Lightbox from '@/components/Lightbox'
import ProductCard from '@/components/ProductCard'

// Real MyLifestyle Network order/sharing link (BestOmar sponsor ID).
const ORDER_URL = 'https://mylifestylenet.com/home/productsharing/181?SponsorId=359055'

export default function ProductDetail() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const lang = (i18n.language?.slice(0, 2) as SupportedLanguage) || 'fr'
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const product = (catalog.products as Product[]).find((p) => p.id === id)

  const related = useMemo(() => {
    if (!product) return []
    return (catalog.products as Product[])
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 3)
  }, [product])

  if (!product) return <Navigate to="/products" replace />

  // A single real product photograph is available per item (see
  // src/assets/products/) — the lightbox zooms into it on click.
  const mainPhoto = getProductPhoto(product)
  const gallery = [mainPhoto]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name[lang],
    description: product.description[lang],
    brand: { '@type': 'Brand', name: product.line },
    sku: product.sku,
  }

  const waMessage = {
    fr: `Bonjour, je souhaite en savoir plus sur ${product.name.fr} (réf. ${product.sku}).`,
    en: `Hello, I'd like to know more about ${product.name.en} (ref. ${product.sku}).`,
    ar: `مرحباً، أرغب في معرفة المزيد عن ${product.name.ar} (المرجع ${product.sku}).`,
  }[lang]

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 min-h-screen">
      <SEO title={`${product.name[lang]} | MyWorld Products`} description={product.tagline[lang]} jsonLd={jsonLd} />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 dark:text-pearl/60 hover:text-gold-600 dark:hover:text-gold-400 mb-10 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 rtl:rotate-180" /> {t('product_detail.back')}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-14">
          {/* Product photo */}
          <div>
            <motion.button
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setLightboxIndex(0)}
              className="block w-full aspect-square rounded-3xl overflow-hidden bg-mist dark:bg-navy-900"
            >
              <img src={mainPhoto} alt={product.name[lang]} className="h-full w-full object-cover" />
            </motion.button>
            <p className="text-xs text-ink/40 dark:text-pearl/40 mt-3">{t('product_detail.gallery_hint')}</p>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs tracking-widest2 uppercase text-gold-600 dark:text-gold-400">{product.line}</span>
              {product.popular && <span className="chip !border-gold-500 !text-gold-600 dark:!text-gold-400">{t('products.popular_badge')}</span>}
              {product.kit && <span className="chip !border-teal-500 !text-teal-600 dark:!text-teal-400">{t('products.kit_badge')}</span>}
            </div>
            <h1 className="font-display italic text-2xl sm:text-4xl md:text-5xl text-ink dark:text-pearl mb-3 sm:mb-4 leading-tight">
              {product.name[lang]}
            </h1>
            <p className="text-lg text-ink/65 dark:text-pearl/65 mb-8">{product.tagline[lang]}</p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8 text-sm">
              <div className="rounded-2xl border border-ink/10 dark:border-pearl/10 p-3 sm:p-4">
                <p className="text-ink/45 dark:text-pearl/45 text-xs uppercase tracking-wide mb-1">{t('product_detail.sku')}</p>
                <p className="font-mono text-ink dark:text-pearl">{product.sku}</p>
              </div>
              <div className="rounded-2xl border border-ink/10 dark:border-pearl/10 p-3 sm:p-4">
                <p className="text-ink/45 dark:text-pearl/45 text-xs uppercase tracking-wide mb-1">{t('product_detail.category')}</p>
                <p className="text-ink dark:text-pearl">{t(`categories.${product.category}`)}</p>
              </div>
              <div className="col-span-2 rounded-2xl border border-ink/10 dark:border-pearl/10 p-3 sm:p-4">
                <p className="text-ink/45 dark:text-pearl/45 text-xs uppercase tracking-wide mb-2">{t('product_detail.availability')}</p>
                <div className="flex flex-wrap gap-2">
                  {product.regions.map((r) => (
                    <span key={r} className="chip">{t(`product_detail.regions.${r}`)}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-10">
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary animate-cta-pulse w-full sm:w-auto"
              >
                <ShoppingBag className="h-4 w-4" /> {t('products.order_now')}
              </a>
              <a
                href={`https://wa.me/21624221225?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-ink/15 dark:border-pearl/20 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-ink dark:text-pearl hover:border-[#25D366] hover:text-[#25D366] transition-all"
              >
                <MessageCircle className="h-4 w-4" /> {t('product_detail.whatsapp_button')}
              </a>
            </div>

            <div>
              <h2 className="font-display italic text-xl text-ink dark:text-pearl mb-3">{t('product_detail.description_title')}</h2>
              <p className="text-ink/65 dark:text-pearl/65 leading-relaxed">{product.description[lang]}</p>
            </div>
          </div>
        </div>

        {/* Mini contact form */}
        <div id="contact-form" className="mt-14 sm:mt-24 rounded-2xl sm:rounded-3xl glass-panel p-5 sm:p-8 md:p-12 scroll-mt-28">
          <h2 className="font-display italic text-xl sm:text-2xl text-ink dark:text-pearl mb-2">{t('product_detail.form_title')}</h2>
          <p className="text-sm text-ink/60 dark:text-pearl/60 mb-8">{t('product_detail.form_subtitle')}</p>
          <ProductQuoteForm productName={product.name[lang]} sku={product.sku} />
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-14 sm:mt-24">
            <h2 className="font-display italic text-xl sm:text-2xl text-ink dark:text-pearl mb-5 sm:mb-8">{t('product_detail.related_title')}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 sm:mt-16 text-center">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 dark:text-gold-400 hover:underline underline-offset-4">
            {t('product_detail.back')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox images={gallery} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNavigate={setLightboxIndex} />
      )}
    </div>
  )
}

function ProductQuoteForm({ productName, sku }: { productName: string; sku: string }) {
  const { t } = useTranslation()
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = form.get('name')
    const email = form.get('email')
    const phone = form.get('phone')
    const message = form.get('message')
    const body = `Nom: ${name}\nEmail: ${email}\nTéléphone: ${phone}\nProduit: ${productName} (${sku})\n\nMessage:\n${message}`
    window.location.href = `mailto:solutionsnetjlidi@gmail.com?subject=${encodeURIComponent('Intérêt produit — ' + productName)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <input name="name" required placeholder={t('contact.form.name')} className="rounded-xl border border-ink/10 dark:border-pearl/15 bg-white dark:bg-navy-800/60 px-4 py-3 text-sm text-ink dark:text-pearl outline-none focus:border-gold-500" />
      <input name="email" type="email" required placeholder={t('contact.form.email')} className="rounded-xl border border-ink/10 dark:border-pearl/15 bg-white dark:bg-navy-800/60 px-4 py-3 text-sm text-ink dark:text-pearl outline-none focus:border-gold-500" />
      <input name="phone" placeholder={t('contact.form.phone')} className="rounded-xl border border-ink/10 dark:border-pearl/15 bg-white dark:bg-navy-800/60 px-4 py-3 text-sm text-ink dark:text-pearl outline-none focus:border-gold-500 md:col-span-2" />
      <textarea name="message" rows={4} placeholder={t('contact.form.message_placeholder')} className="rounded-xl border border-ink/10 dark:border-pearl/15 bg-white dark:bg-navy-800/60 px-4 py-3 text-sm text-ink dark:text-pearl outline-none focus:border-gold-500 md:col-span-2" />
      <button type="submit" className="btn-primary md:col-span-2 justify-self-start">
        {t('contact.form.submit')}
      </button>
      {sent && <p className="md:col-span-2 text-sm text-teal-600 dark:text-teal-400">{t('contact.form.success')}</p>}
    </form>
  )
}
