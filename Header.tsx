import { useState } from 'react';
import { ShoppingBag, Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useCart } from '@/cart/CartContext';
import { KiaCharmLogo } from '@/components/Logo';
import type { ProductCategory } from '@/types';
import type { TranslationKey } from '@/i18n/translations';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { key: TranslationKey; target: string }[] = [
  { key: 'nav_home', target: 'home' },
  { key: 'nav_shop', target: 'shop' },
  { key: 'nav_bags', target: 'category-women-bags' },
  { key: 'nav_wShoes', target: 'category-women-shoes' },
  { key: 'nav_mShoes', target: 'category-men-shoes' },
];

export function Header({ onNavigate, onOpenCart }: HeaderProps) {
  const { t, lang, setLang } = useLanguage();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (target: string) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 bg-noir-950/95 backdrop-blur border-b border-champagne-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <button onClick={() => go('home')} aria-label="KIA CHARM home" className="py-2">
            <KiaCharmLogo variant="light" size="sm" />
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => go(item.target)}
                className="text-cream-100/80 hover:text-champagne-400 text-sm tracking-wide transition-colors"
              >
                {t(item.key)}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}
              className="flex items-center gap-1.5 text-xs text-cream-100/80 hover:text-champagne-400 border border-champagne-500/30 rounded-full px-3 py-1.5 transition-colors"
              aria-label="Switch language"
            >
              <Globe size={14} />
              {lang === 'fa' ? 'EN' : 'فا'}
            </button>

            <button
              onClick={onOpenCart}
              className="relative p-2.5 text-cream-100 hover:text-champagne-400 transition-colors"
              aria-label={t('cart_title')}
            >
              <ShoppingBag size={22} />
              {count > 0 && (
                <span className="absolute -top-0.5 -end-0.5 bg-champagne-500 text-noir-950 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {count > 9 ? '9+' : count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden p-2.5 text-cream-100 hover:text-champagne-400 transition-colors"
              aria-label="Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav className="lg:hidden border-t border-champagne-500/20 bg-noir-950 px-4 pb-4">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => go(item.target)}
              className="block w-full text-start py-3.5 text-cream-100/85 hover:text-champagne-400 border-b border-white/5 text-sm tracking-wide transition-colors"
            >
              {t(item.key)}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
