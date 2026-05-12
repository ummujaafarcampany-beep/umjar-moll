import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ShoppingBag, Globe, Menu, X } from 'lucide-react'
import { useLang, type Language } from '@/lib/i18n'
import { useCart } from '@/lib/cart'

const languages: { code: Language; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'EN' },
  { code: 'fr', label: 'Français', native: 'FR' },
  { code: 'ar', label: 'العربية', native: 'AR' },
]

export function Header() {
  const { t, lang, setLang } = useLang()
  const { count, setIsOpen } = useCart()
  const [langOpen, setLangOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const currentLang = languages.find((l) => l.code === lang)

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-obsidian/95 backdrop-blur-md border-b border-smoke">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-pearl/60 hover:text-gold transition-colors"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex flex-col items-center group">
            <span
              className="text-lg md:text-xl tracking-[0.3em] text-pearl font-serif font-bold uppercase"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {t('siteName')}
            </span>
            <span className="text-[0.55rem] tracking-[0.4em] text-gold uppercase hidden md:block">
              {t('tagline')}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-xs tracking-[0.15em] uppercase text-pearl/70 hover:text-gold transition-colors"
            >
              {lang === 'fr' ? 'Collection' : lang === 'ar' ? 'المجموعة' : 'Collection'}
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Language switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 text-pearl/60 hover:text-gold transition-colors"
                aria-label={t('language')}
              >
                <Globe size={16} />
                <span className="text-xs tracking-widest hidden sm:block">
                  {currentLang?.native}
                </span>
              </button>
              {langOpen && (
                <div className="absolute top-full mt-2 right-0 bg-onyx border border-smoke rounded-sm shadow-xl min-w-[140px] overflow-hidden">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false) }}
                      className={`w-full text-left px-4 py-2.5 text-xs tracking-wider transition-colors ${
                        lang === l.code
                          ? 'text-gold bg-smoke'
                          : 'text-pearl/70 hover:text-gold hover:bg-charcoal'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Cart button */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative flex items-center gap-2 text-pearl/80 hover:text-gold transition-colors"
              aria-label={t('cart')}
            >
              <ShoppingBag size={20} />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-obsidian text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
              <span className="text-xs tracking-widest hidden md:block">{t('cart')}</span>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-smoke py-4">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-xs tracking-[0.15em] uppercase text-pearl/70 hover:text-gold transition-colors"
            >
              {lang === 'fr' ? 'Collection' : lang === 'ar' ? 'المجموعة' : 'Collection'}
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
