import { Minus, Plus, Trash2, X, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useCart } from '@/cart/CartContext';
import { formatToman } from '@/utils/format';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { t, lang, dir } = useLanguage();
  const { items, total, setQuantity, remove, count } = useCart();

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        open ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-noir-950/60 backdrop-blur-sm" onClick={onClose} />

      <aside
        className={`absolute top-0 end-0 h-full w-full max-w-md bg-cream-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : dir === 'rtl' ? '-translate-x-full' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 h-20 bg-noir-950 text-cream-100">
          <h2 className="font-display text-2xl font-semibold flex items-center gap-3">
            <ShoppingBag size={20} className="text-champagne-400" />
            {t('cart_title')}
            {count > 0 && (
              <span className="text-sm text-champagne-400 font-sans">({count})</span>
            )}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:text-champagne-400 transition-colors"
            aria-label={t('continue_shopping')}
          >
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-noir-600/70 px-6 text-center">
            <ShoppingBag size={48} className="text-champagne-500/40" />
            <p className="font-display text-2xl text-noir-900">{t('cart_empty')}</p>
            <p className="text-sm">{t('cart_empty_hint')}</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map(({ key, product, quantity, size, color }) => (
                <div
                  key={key}
                  className="flex gap-4 bg-white rounded-xl border border-cream-200 p-3"
                >
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    className="w-20 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-noir-900 text-sm leading-snug">
                        {product.name[lang]}
                      </h3>
                      <button
                        onClick={() => remove(key)}
                        className="text-noir-600/50 hover:text-red-700 transition-colors p-1"
                        aria-label={t('remove')}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-noir-600/70 mt-0.5">
                      {color && `${t('colors_label')} ${color[lang]} · `}
                      {size !== undefined && `${t('select_size')}: ${
                        lang === 'fa'
                          ? size.toLocaleString('fa-IR', { useGrouping: false })
                          : size
                      } · `}
                      {formatToman(product.priceToman, lang)}
                    </p>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-1 bg-cream-100 rounded-full">
                        <button
                          onClick={() => setQuantity(key, quantity - 1)}
                          className="p-2 text-noir-800 hover:text-champagne-600"
                          aria-label="−"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center text-sm font-medium">
                          {lang === 'fa'
                            ? quantity.toLocaleString('fa-IR', { useGrouping: false })
                            : quantity}
                        </span>
                        <button
                          onClick={() => setQuantity(key, quantity + 1)}
                          className="p-2 text-noir-800 hover:text-champagne-600"
                          aria-label="+"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-noir-900">
                        {formatToman(product.priceToman * quantity, lang)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-cream-200 bg-white px-6 py-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-noir-600">{t('subtotal')}</span>
                <span className="font-display text-2xl font-bold text-noir-900">
                  {formatToman(total, lang)}
                </span>
              </div>
              <p className="text-xs text-green-700">{t('shipping_note')}</p>
              <button
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
                className="w-full flex items-center justify-center gap-2 bg-noir-950 text-champagne-400 rounded-full py-3.5 font-medium hover:bg-noir-800 transition-colors"
              >
                {t('checkout_btn')}
                <ArrowIcon size={18} />
              </button>
              <button
                onClick={onClose}
                className="w-full text-sm text-noir-600 hover:text-champagne-600 py-1 transition-colors"
              >
                {t('continue_shopping')}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
