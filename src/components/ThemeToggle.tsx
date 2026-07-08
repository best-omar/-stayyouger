import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '@/hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useTranslation()

  return (
    <button
      onClick={toggleTheme}
      aria-label={t('common.darkMode')}
      title={t('common.darkMode')}
      className="flex h-9 w-9 items-center justify-center rounded-full text-ink/80 dark:text-pearl/80 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
    >
      {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  )
}
