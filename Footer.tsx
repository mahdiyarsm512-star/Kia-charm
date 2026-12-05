import { Phone, MapPin, Clock, Info } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { KiaCharmLogo } from '@/components/Logo';
import type { TranslationKey } from '@/i18n/translations';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const LINKS: { key: TranslationKey; target: string }[] = [
  { key: 'nav_home', target: 'home' },
  { key: 'nav_shop', target: 'shop' },
  { key: 'nav_bags', target: 'category-women-bags' },
  { key: 'nav_wShoes', target: 'category-women-shoes' },
  { key: 'nav_mShoes', target: 'category-men-shoes' },
];

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bg-noir-950 text-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <KiaCharmLogo variant="light" size="sm" />
            <p className="text-sm text-cream-200/70 leading-relaxed">{t('footer_about')}</p>
          </div>

          <div>
            <h3 className="text-champagne-400 text-sm tracking-wide font-medium mb-4">
              {t('footer_links')}
            </h3>
            <ul className="space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.key}>
                  <button
                    onClick={() => onNavigate(link.target)}
                    className="text-sm text-cream-200/70 hover:text-champagne-400 transition-colors"
                  >
                    {t(link.key)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-champagne-400 text-sm tracking-wide font-medium mb-4">
              {t('footer_contact')}
            </h3>
            <ul className="space-y-3 text-sm text-cream-200/70">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-champagne-500 shrink-0 mt-0.5" />
                {t('footer_address')}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-champagne-500 shrink-0" />
                <span dir="ltr">+98 21 1234 5678</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={16} className="text-champagne-500 shrink-0" />
                {t('footer_hours')}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-champagne-400 text-sm tracking-wide font-medium mb-4 flex items-center gap-2">
              <Info size={15} />
            </h3>
            <p className="text-xs text-cream-200/60 leading-relaxed bg-noir-900 border border-champagne-500/20 rounded-xl p-4">
              {t('footer_demo_note')}
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 text-center text-xs text-cream-200/50">
          © {new Date().getFullYear()} KIA CHARM — {t('footer_rights')}
        </div>
      </div>
    </footer>
  );
}
