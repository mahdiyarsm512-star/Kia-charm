import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Gem,
  Plus,
  Check,
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { useCart } from '@/cart/CartContext';
import { formatToman } from '@/utils/format';
import { categoryLabel } from '@/i18n/translations';
import type { ProductCategory } from '@/types';

const HERO_IMAGE =
  'https://images.pexels.com/photos/40720650/pexels-photo-40720650.jpeg?auto=compress&cs=tinysrgb&w=1920';
const HERO_SIDE_IMAGE =
  'https://images.pexels.com/photos/1475034/pexels-photo-1475034.jpeg?auto=compress&cs=tinysrgb&w=1200';

const CATEGORY_IMAGES: Record<ProductCategory, string> = {
  'women-bags':
    'https://images.pexels.com/photos/10718773/pexels-photo-10718773.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'women-shoes':
    'https://images.pexels.com/photos/31450733/pexels-photo-31450733.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'men-shoes':
    'https://images.pexels.com/photos/15776449/pexels-photo-15776449.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

const EDITORIAL_IMAGE =
  'https://images.pexels.com/photos/20177238/pexels-photo-20177238.jpeg?auto=compress&cs=tinysrgb&w=1600';

const SPOTLIGHT_IMAGE =
  'https://images.pexels.com/photos/29064591/pexels-photo-29064591.jpeg?auto=compress&cs=tinysrgb&w=1200';

const FEATURES: { icon: typeof Gem; text: { fa: string; en: string } }[] = [
  {
    icon: Gem,
    text: {
      fa: 'چرم درجه‌یک و دست‌دوز',
      en: 'Premium hand-stitched leather',
    },
  },
  {
    icon: Truck,
    text: {
      fa: 'ارسال رایگان به سراسر ایران',
      en: 'Free shipping across Iran',
    },
  },
  {
    icon: ShieldCheck,
    text: {
      fa: 'ضمانت اصالت کالا',
      en: 'Authenticity guarantee',
    },
  },
  {
    icon: Sparkles,
    text: {
      fa: 'طراحی اختصاصی کیا چارم',
      en: 'Exclusive KIA CHARM designs',
    },
  },
];

interface HomePageProps {
  onNavigate: (sectionId: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t, lang, dir } = useLanguage();
  const { add } = useCart();
  const [spotlightAdded, setSpotlightAdded] = useState(false);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const signature =
    PRODUCTS.find((p) => p.id === 'bag-zarin') ?? PRODUCTS[0];

  const handleSpotlightAdd = () => {
    add(signature);
    setSpotlightAdded(true);
    window.setTimeout(() => setSpotlightAdded(false), 1600);
  };

  return (
    <main>
      {/* Hero — cinematic split with editorial photography */}
      <section
        id="home"
        className="relative min-h-[92svh] flex items-center overflow-hidden bg-noir-950"
      >
        <img
          src={HERO_IMAGE}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-top opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-noir-950/85 via-noir-950/50 to-noir-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-noir-950/90 via-noir-950/25 to-noir-950/55 rtl:bg-gradient-to-l" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <div className="animate-fade-up flex items-center gap-4">
              <span className="h-px w-12 bg-champagne-500/70" />
              <p className="text-champagne-400 tracking-luxe uppercase text-[11px] sm:text-sm">
                {t('hero_kicker')}
              </p>
            </div>
            <h1 className="animate-fade-up animation-delay-200 mt-6 font-display text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] text-cream-50 font-medium">
              {t('hero_title_1')}{' '}
              <span className="gold-shimmer italic">{t('hero_title_2')}</span>
            </h1>
            <p className="animate-fade-up animation-delay-400 mt-7 max-w-xl text-cream-200/85 leading-loose text-base sm:text-lg">
              {t('hero_subtitle')}
            </p>
            <div className="animate-fade-up animation-delay-600 mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('shop')}
                className="group flex items-center gap-2 bg-gradient-to-r from-champagne-600 via-champagne-500 to-champagne-600 bg-[length:200%_auto] text-noir-950 rounded-full px-9 py-4 font-semibold shadow-lg shadow-champagne-500/20 hover:bg-right transition-all duration-500 hover:gap-3"
              >
                {t('hero_cta')}
                <ArrowIcon size={18} className="transition-transform group-hover:scale-110" />
              </button>
              <span className="text-cream-200/60 text-[11px] sm:text-xs border border-champagne-500/25 rounded-full px-4 py-2.5 tracking-wide backdrop-blur-sm">
                {t('hero_demo_badge')}
              </span>
            </div>
          </div>

          {/* Elegant gold-silk panel with arch framing — desktop only */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="animate-fade-up animation-delay-400 relative ms-auto w-72 xl:w-80">
              <div className="absolute -inset-3 border border-champagne-500/40 rounded-t-[10rem] rounded-b-2xl" />
              <div className="relative overflow-hidden rounded-t-[10rem] rounded-b-2xl">
                <img
                  src={HERO_SIDE_IMAGE}
                  alt=""
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-950/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 inset-x-0 hidden sm:flex flex-col items-center gap-1.5 text-cream-200/50">
          <span className="text-[10px] tracking-luxe uppercase">{t('hero_scroll')}</span>
          <span className="w-px h-8 bg-gradient-to-b from-champagne-500/70 to-transparent relative overflow-hidden">
            <span className="animate-scroll-dot absolute top-0 inset-x-0 h-2 bg-champagne-400 rounded-full" />
          </span>
        </div>
      </section>

      {/* Feature strip */}
      <section className="bg-noir-900 border-y border-champagne-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-6">
          {FEATURES.map(({ icon: Icon, text }, idx) => (
            <div
              key={text.en}
              className={`flex items-center gap-3 text-cream-100/85 ${
                idx > 0 ? 'lg:border-s lg:border-champagne-500/15 lg:ps-6' : ''
              }`}
            >
              <Icon size={20} className="text-champagne-400 shrink-0" />
              <span className="text-xs sm:text-sm">{text[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Gold marquee ribbon */}
      <div className="bg-gradient-to-r from-champagne-700 via-champagne-500 to-champagne-700 overflow-hidden py-3">
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <span
              key={copy}
              aria-hidden={copy === 1}
              className="text-noir-950 text-xs sm:text-sm tracking-luxe uppercase font-medium"
            >
              {t('marquee_items')}
            </span>
          ))}
        </div>
      </div>

      {/* Categories — editorial showcase */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {CATEGORIES.map((cat, idx) => (
            <button
              key={cat}
              onClick={() => onNavigate(`category-${cat}`)}
              className={`group relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-[3/4] text-start ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <img
                src={CATEGORY_IMAGES[cat]}
                alt={categoryLabel(lang, cat)}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir-950/95 via-noir-950/20 to-transparent" />
              <div className="absolute top-0 inset-x-0 p-7 flex justify-end">
                <span className="font-display text-5xl font-medium text-cream-50/15 group-hover:text-champagne-500/40 transition-colors duration-500">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="absolute bottom-0 inset-x-0 p-7">
                <h3 className="font-display text-3xl font-semibold text-cream-50">
                  {categoryLabel(lang, cat)}
                </h3>
                <p className="mt-1.5 text-sm text-cream-200/75">
                  {t(
                    cat === 'women-bags'
                      ? 'cat_women_bags_desc'
                      : cat === 'women-shoes'
                        ? 'cat_women_shoes_desc'
                        : 'cat_men_shoes_desc',
                  )}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-champagne-400 text-sm tracking-wide transition-all duration-300 group-hover:gap-3.5">
                  {t('view_category')}
                  <ArrowIcon
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Signature piece spotlight */}
      <section className="bg-cream-100 border-y border-champagne-500/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative order-1 lg:order-2">
            <div className="relative max-w-md mx-auto lg:ms-auto">
              <div className="absolute -inset-3 border border-champagne-500/50 rounded-t-[9rem] rounded-b-3xl" />
              <img
                src={SPOTLIGHT_IMAGE}
                alt={signature.name[lang]}
                loading="lazy"
                className="relative w-full aspect-[4/5] object-cover rounded-t-[9rem] rounded-b-3xl"
              />
              <span className="absolute top-5 start-5 bg-noir-950/75 backdrop-blur-sm text-champagne-400 text-[10px] tracking-wide px-3 py-1.5 rounded-full border border-champagne-500/40">
                {t('demo_product')}
              </span>
            </div>
          </div>

          <div className="order-2 lg:order-1 text-center lg:text-start">
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <span className="h-px w-10 bg-champagne-500/70" />
              <p className="text-champagne-600 tracking-luxe uppercase text-[11px] sm:text-xs">
                {t('spotlight_kicker')}
              </p>
            </div>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl font-semibold text-noir-900 leading-tight">
              {signature.name[lang]}
            </h2>
            <p className="mt-5 text-noir-600/85 leading-loose max-w-md mx-auto lg:mx-0">
              {signature.description[lang]}
            </p>
            <p className="mt-5 font-display text-3xl font-bold text-noir-900">
              {formatToman(signature.priceToman, lang)}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                onClick={handleSpotlightAdd}
                className={`flex items-center gap-2 rounded-full px-8 py-3.5 font-semibold transition-all duration-300 ${
                  spotlightAdded
                    ? 'bg-green-700 text-white'
                    : 'bg-noir-950 text-champagne-400 hover:bg-noir-800'
                }`}
              >
                {spotlightAdded ? <Check size={18} /> : <Plus size={18} />}
                {spotlightAdded ? t('added_to_cart') : t('spotlight_cta')}
              </button>
              <span className="text-xs text-noir-600/70">{t('spotlight_note')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial philosophy band */}
      <section className="relative overflow-hidden bg-noir-950">
        <img
          src={EDITORIAL_IMAGE}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-noir-950 via-noir-950/80 to-noir-950/60 rtl:bg-gradient-to-l" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-xl mx-auto lg:mx-0 lg:ms-0 text-center lg:text-start">
            <p className="text-champagne-400 tracking-luxe uppercase text-[11px] sm:text-xs">
              {t('editorial_kicker')}
            </p>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl leading-snug text-cream-50 font-medium">
              {t('editorial_title')}
            </h2>
            <p className="mt-5 text-cream-200/80 leading-loose">{t('editorial_body')}</p>
            <button
              onClick={() => onNavigate('shop')}
              className="mt-8 inline-flex items-center gap-2 text-champagne-400 text-sm tracking-wide border-b border-champagne-500/50 pb-1 hover:border-champagne-400 hover:gap-3.5 transition-all duration-300"
            >
              {t('editorial_cta')}
              <ArrowIcon size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Shop grid */}
      <section
        id="shop"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 scroll-mt-20"
      >
        <div className="text-center mb-14">
          <p className="text-champagne-600 tracking-luxe uppercase text-[11px] sm:text-xs">
            {t('brandTagline')}
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-noir-900">
            {t('shop_title')}
          </h2>
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-champagne-500/50" />
            <Gem size={14} className="text-champagne-500" />
            <span className="h-px w-10 bg-champagne-500/50" />
          </div>
          <p className="mt-5 text-noir-600/80">{t('shop_subtitle')}</p>
        </div>

        {CATEGORIES.map((cat) => (
          <div key={cat} id={`category-${cat}`} className="mb-16 scroll-mt-24">
            <div className="flex items-baseline gap-4 mb-7">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-noir-900">
                {categoryLabel(lang, cat)}
              </h3>
              <span className="hidden sm:block flex-1 h-px gold-hairline" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {PRODUCTS.filter((p) => p.category === cat).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
