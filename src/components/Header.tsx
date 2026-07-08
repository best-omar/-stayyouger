import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeToggle from './ThemeToggle'
import omarsoftLogo from '@/assets/brand/omarsoft-logo.jpg'

// Cross-links to the rest of the OmarSoft / BestOmar digital ecosystem.
const ECOSYSTEM_LINKS = {
  landing: 'https://solutionsnetjlidi-dotcom.github.io/omarstore/',
  // Real MyLifestyle Network ordering link (BestOmar's sponsor/referral link).
  order: 'https://mylifestylenet.com/home/productsharing/181?SponsorId=359055',
}

export default function Header() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [])

  const navItems = [
    { to: '/', label: t('nav.home') },
    { to: '/products', label: t('nav.products') },
    { to: '/categories', label: t('nav.categories') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-panel shadow-glass py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full ring-2 ring-gold-400/60 shadow-goldGlow">
            <img src={omarsoftLogo} alt="OmarSoft" className="h-full w-full object-cover" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display italic text-lg text-ink dark:text-pearl group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
              {t('brand.name')}
            </span>
            <span className="font-mono text-[9px] tracking-widest2 uppercase text-ink/50 dark:text-pearl/50">
              OmarSoft
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-gold-600 dark:text-gold-400'
                    : 'text-ink/75 dark:text-pearl/75 hover:text-gold-600 dark:hover:text-gold-400'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-1">
          <a
            href={ECOSYSTEM_LINKS.order}
            target="_blank"
            rel="noopener noreferrer"
            className="chip hover:border-gold-500 hover:text-gold-600 dark:hover:text-gold-400 transition-colors mr-2"
          >
            {t('nav.wellnessStore')}
            <ExternalLink className="h-3 w-3" />
          </a>
          <ThemeToggle />
          <LanguageSwitcher />
        </div>

        <button
          className="lg:hidden flex h-10 w-10 items-center justify-center text-ink dark:text-pearl"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden glass-panel mx-4 mt-2 rounded-2xl"
          >
            <nav className="flex flex-col gap-1 p-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium ${
                      isActive
                        ? 'bg-gold-500/10 text-gold-600 dark:text-gold-400'
                        : 'text-ink/80 dark:text-pearl/80'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={ECOSYSTEM_LINKS.order}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-ink/80 dark:text-pearl/80"
              >
                {t('nav.wellnessStore')}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <div className="flex items-center justify-between px-4 pt-2">
                <ThemeToggle />
                <LanguageSwitcher />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
