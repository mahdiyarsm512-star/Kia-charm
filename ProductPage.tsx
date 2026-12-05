import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  ChevronRight,
  ChevronLeft,
  Gem,
} from 'lucide-react';
import type { Product } from '@/types';
import { useLanguage } from '@/i18n/LanguageContext';
import { useCart } from '@/cart/CartContext';
import { formatToman } from '@/utils/format';
import { categoryLabel } from '@/i18n/translations';
import { getRelatedProducts } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

interface ProductPageProps {
  product: Product;
  onBackToShop: () => void;
}

export function ProductPage({ product, onBackToShop }: ProductPageProps) {
  const { t, lang, dir } = useLanguage();
  const { add } = useCart();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const ChevronIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState<number | null>(product.sizes ? null : undefined);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeHint, setSizeHint] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setColor(0);
    setSize(product.sizes ? null : undefined);
    setQuantity(1);
    setAdded(false);
    setSizeHint(false);
  }, [product]);

  const related = getRelatedProducts(product);

  const handleAdd = () => {
    if (product.sizes && size === null) {
      setSizeHint(true);
      return;
    }
    add(product, quantity, size ?? undefined, product.colors[color]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <main className="bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-noir-600/70 mb-8 flex-wrap">
          <button onClick={onBackToShop} className="hover:text-champagne-600 transition-colors">
            {t('shop_title')}
          </button>
          <ChevronIcon size={13} className="opacity-50" />
          <span>{categoryLabel(lang, product.category)}</span>
          <ChevronIcon size={13} className="opacity-50" />
          <span className="text-noir-900 font-medium">{product.name[lang]}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Gallery */}
          <div>
            <div className="relative rounded-3xl overflow-hidden bg-cream-100 aspect-[4/5]">
              <img
                src={product.gallery[activeImage]}
                alt={product.name[lang]}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 start-4 bg-noir-950/70 backdrop-blur-sm text-champagne-400 text-[10px] tracking-wide px-3 py-1.5 rounded-full border border-champagne-500/40">
                {t('demo_product')}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.gallery.map((src, idx) => (
                <button
                  key={src}
                  onClick={() => setActiveImage(idx)}
                  aria-label={`${product.name[lang]} — ${idx + 1}`}
                  className={`relative rounded-xl overflow-hidden aspect-square bg-cream-100 transition-all duration-300 ${
                    idx === activeImage
                      ? 'ring-2 ring-champagne-500 ring-offset-2 ring-offset-cream-50'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <p className="text-champagne-600 tracking-luxe uppercase text-[11px]">
              {categoryLabel(lang, product.category)}
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-noir-900 leading-tight">
              {product.name[lang]}
            </h1>
            <p className="mt-5 text-noir-600/85 leading-loose">{product.description[lang]}</p>
            <p className="mt-3 text-sm text-champagne-700 flex items-center gap-2">
              <Gem size={14} />
              {t('crafted_note')}
            </p>

            <p className="mt-6 font-display text-3xl sm:text-4xl font-bold text-noir-900">
              {formatToman(product.priceToman, lang)}
            </p>

            {/* Color selection */}
            <div className="mt-8">
              <h2 className="text-sm font-medium text-noir-800 mb-3">
                {t('select_color')}: <span className="text-noir-600/70 font-normal">{product.colors[color][lang]}</span>
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.en}
                    onClick={() => setColor(idx)}
                    className={`rounded-full px-4 py-2 text-sm border transition-all duration-300 ${
                      idx === color
                        ? 'bg-noir-950 text-champagne-400 border-noir-950'
                        : 'bg-white text-noir-800 border-cream-300 hover:border-champagne-500'
                    }`}
                  >
                    {c[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selection */}
            {product.sizes && (
              <div className="mt-6">
                <div className="flex items-baseline justify-between mb-3">
                  <h2 className="text-sm font-medium text-noir-800">{t('select_size')}</h2>
                  <span className="text-[11px] text-noir-600/60">{t('size_guide_note')}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setSize(s);
                        setSizeHint(false);
                      }}
                      className={`w-12 h-11 rounded-xl text-sm border transition-all duration-300 ${
                        size === s
                          ? 'bg-noir-950 text-champagne-400 border-noir-950'
                          : 'bg-white text-noir-800 border-cream-300 hover:border-champagne-500'
                      }`}
                    >
                      {lang === 'fa' ? s.toLocaleString('fa-IR', { useGrouping: false }) : s}
                    </button>
                  ))}
                </div>
                {sizeHint && (
                  <p className="mt-2 text-xs text-red-700">{t('select_size_first')}</p>
                )}
              </div>
            )}

            {/* Quantity + Add to cart */}
            <div className="mt-8 flex flex-wrap items-stretch gap-4">
              <div className="flex items-center bg-white border border-cream-300 rounded-full">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3.5 text-noir-800 hover:text-champagne-600 transition-colors"
                  aria-label="−"
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-medium" aria-live="polite">
                  {lang === 'fa'
                    ? quantity.toLocaleString('fa-IR', { useGrouping: false })
                    : quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(9, q + 1))}
                  className="p-3.5 text-noir-800 hover:text-champagne-600 transition-colors"
                  aria-label="+"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={handleAdd}
                className={`flex-1 min-w-48 flex items-center justify-center gap-2 rounded-full px-8 py-3.5 font-semibold transition-all duration-300 ${
                  added
                    ? 'bg-green-700 text-white'
                    : 'bg-noir-950 text-champagne-400 hover:bg-noir-800'
                }`}
              >
                {added ? <Check size={18} /> : <ShoppingBag size={18} />}
                {added ? t('added_to_cart') : t('add_to_cart')}
              </button>
            </div>

            {/* Specifications */}
            <div className="mt-10 bg-white rounded-2xl border border-cream-200 overflow-hidden">
              <h2 className="font-display text-xl font-semibold text-noir-900 px-6 py-4 border-b border-cream-200 bg-cream-100/60">
                {t('specifications')}
              </h2>
              <dl className="divide-y divide-cream-100">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label.en}
                    className="flex items-start justify-between gap-6 px-6 py-3.5"
                  >
                    <dt className="text-sm text-noir-600/70 shrink-0">{spec.label[lang]}</dt>
                    <dd className="text-sm text-noir-900 text-end">{spec.value[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related products */}
        <section className="mt-20 lg:mt-28">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-noir-900">
              {t('related_products')}
            </h2>
            <span className="flex-1 h-px gold-hairline" />
            <button
              onClick={onBackToShop}
              className="shrink-0 inline-flex items-center gap-2 text-sm text-champagne-600 hover:text-noir-900 transition-colors"
            >
              {t('back_to_shop')}
              <ArrowIcon size={15} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
