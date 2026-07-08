import { useTranslation } from 'react-i18next'
import SEO from '@/components/SEO'
import HeroSection from '@/sections/HeroSection'
import CompanyIntro from '@/sections/CompanyIntro'
import CategoriesSection from '@/sections/CategoriesSection'
import PopularProducts from '@/sections/PopularProducts'
import CTASection from '@/sections/CTASection'

export default function Home() {
  const { t } = useTranslation()
  return (
    <>
      <SEO title={t('seo.home_title')} description={t('seo.home_desc')} />
      <HeroSection />
      <CompanyIntro />
      <CategoriesSection />
      <PopularProducts />
      <CTASection />
    </>
  )
}
