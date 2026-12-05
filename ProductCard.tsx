import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types';
import { useLanguage } from '@/i18n/LanguageContext';
import { useCart } from '@/cart/CartContext';
import { formatToman } from '@/utils/format';
import { categoryLabel } from '@/i18n/translations';

interface ProductCardProps {
  product: Product;
  onOpen?: (productId: string) => void;
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  const { t, lang } = useLanguage();
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    add(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const handleOpen = () => onOpen?.(product.id);

  const clickable = onOpen ? 'cursor-pointer' : '';

  return (
    <article
      onClick={handleOpen}
      role={onOpen ? 'button' : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onKeyDown={
        onOpen
          ? (e) => {
              if (e.key === 'Enter') handleOpen();
            }
          : undefined
      }
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-noir-900/10 border border-cream-200 hover:border-champagne-500/40 transition-all duration-500 hover:-translate-y-1.5 flex flex-col text-start ${clickable}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-cream-100">
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
        />
        {/* Inner couture frame */}
        <div className="pointer-events-none absolute inset-2 border border-cream-50/25 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        <span className="absolute top-3 start-3 bg-noir-950/70 backdrop-blur-sm text-champagne-400 text-[10px] tracking-wide px-2.5 py-1 rounded-full border border-champagne-500/40">
          {t('demo_product')}
        </span>
        <span className="absolute bottom-3 start-3 bg-cream-50/90 backdrop-blur-sm text-noir-800 text-[11px] px-2.5 py-1 rounded-full">
          {categoryLabel(lang, product.category)}
        </span>

        {/* Quick add — slides up over the photo on hover (always visible on touch) */}
        <div className="absolute inset-x-3 bottom-3 sm:opacity-0 sm:translate-y-3 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-500">
          <button
            onClick={handleAdd}
            className={`w-full flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-medium backdrop-blur-md transition-colors duration-300 ${
              added
                ? 'bg-green-700/95 text-white'
                : 'bg-noir-950/85 text-champagne-400 hover:bg-champagne-500 hover:text-noir-950'
            }`}
          >
            {added ? <Check size={16} /> : <ShoppingBag size={15} />}
            {added ? t('added_to_cart') : t('add_to_cart')}
          </button>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display text-xl font-semibold text-noir-900 leading-snug">
            {product.name[lang]}
          </h3>
          <p className="mt-1.5 text-sm text-noir-600/75 leading-relaxed line-clamp-2">
            {product.description[lang]}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {product.colors.map((c) => (
            <span
              key={c.en}
              className="text-[11px] text-noir-600/80 bg-cream-100 border border-cream-200 rounded-full px-2.5 py-0.5"
            >
              {c[lang]}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-3 border-t border-cream-100 flex items-center">
          <span className="font-display text-lg font-bold text-noir-900">
            {formatToman(product.priceToman, lang)}
          </span>
        </div>
      </div>
    </article>
  );
}
