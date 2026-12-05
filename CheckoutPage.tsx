import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useCart } from '@/cart/CartContext';
import { formatToman } from '@/utils/format';
import { supabase } from '@/lib/supabase';
import type { CustomerInfo } from '@/types';

type Phase = 'form' | 'placing' | 'success' | 'error';

const initialCustomer: CustomerInfo = { name: '', phone: '', address: '' };

interface CheckoutPageProps {
  onBackToShop: () => void;
}

export function CheckoutPage({ onBackToShop }: CheckoutPageProps) {
  const { t, lang, dir } = useLanguage();
  const { items, total, clear } = useCart();
  const [customer, setCustomer] = useState<CustomerInfo>(initialCustomer);
  const [errors, setErrors] = useState<Partial<CustomerInfo>>({});
  const [phase, setPhase] = useState<Phase>('form');

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const validate = (): boolean => {
    const next: Partial<CustomerInfo> = {};
    if (!customer.name.trim()) next.name = t('required_field');
    if (!customer.phone.trim()) next.phone = t('required_field');
    else if (!/^[0-9+\-\s()۰-۹]{8,15}$/.test(customer.phone.trim()))
      next.phone = t('invalid_phone');
    if (!customer.address.trim()) next.address = t('required_field');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || items.length === 0) return;
    setPhase('placing');
    const { error } = await supabase.from('orders').insert({
      customer_name: customer.name.trim(),
      customer_phone: customer.phone.trim(),
      shipping_address: customer.address.trim(),
      items: items.map(({ product, quantity, size, color }) => ({
        id: product.id,
        name: product.name.en,
        price: product.priceToman,
        quantity,
        size: size ?? null,
        color: color ? color.en : null,
      })),
      total_price: total,
    });
    if (error) {
      setPhase('error');
      return;
    }
    clear();
    setPhase('success');
  };

  if (phase === 'success') {
    return (
      <main className="min-h-[70vh] flex items-center justify-center bg-cream-50 px-4 py-20">
        <div className="max-w-md w-full text-center bg-white rounded-3xl border border-cream-200 shadow-lg p-10">
          <CheckCircle2 size={64} className="mx-auto text-green-700" />
          <h1 className="mt-6 font-display text-3xl font-semibold text-noir-900">
            {t('order_success_title')}
          </h1>
          <p className="mt-4 text-noir-600 leading-relaxed">{t('order_success_body')}</p>
          <button
            onClick={onBackToShop}
            className="mt-8 w-full bg-noir-950 text-champagne-400 rounded-full py-3.5 font-medium hover:bg-noir-800 transition-colors"
          >
            {t('back_to_shop')}
          </button>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center bg-cream-50 px-4 py-20">
        <div className="text-center">
          <ShoppingBag size={48} className="mx-auto text-champagne-500/40" />
          <p className="mt-4 font-display text-2xl text-noir-900">{t('cart_empty')}</p>
          <button
            onClick={onBackToShop}
            className="mt-6 inline-flex items-center gap-2 bg-noir-950 text-champagne-400 rounded-full px-8 py-3 font-medium hover:bg-noir-800 transition-colors"
          >
            {t('back_to_shop')}
          </button>
        </div>
      </main>
    );
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-noir-900 placeholder:text-noir-600/40 focus:outline-none focus:ring-2 transition-colors ${
      hasError
        ? 'border-red-600 focus:ring-red-600/30'
        : 'border-cream-300 focus:ring-champagne-500/40 focus:border-champagne-500'
    }`;

  return (
    <main className="bg-cream-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-noir-900">
            {t('checkout_title')}
          </h1>
          <p className="mt-3 text-noir-600/80">{t('checkout_subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <form onSubmit={handleSubmit} noValidate className="lg:col-span-3 space-y-5">
            <div className="bg-white rounded-2xl border border-cream-200 p-6 sm:p-8 space-y-5 shadow-sm">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-noir-800 mb-1.5">
                  {t('full_name')}
                </label>
                <input
                  id="name"
                  type="text"
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  placeholder={t('name_placeholder')}
                  className={inputClass(!!errors.name)}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-noir-800 mb-1.5">
                  {t('phone')}
                </label>
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder={t('phone_placeholder')}
                  className={`${inputClass(!!errors.phone)} ${dir === 'rtl' ? 'text-end' : ''}`}
                />
                {errors.phone && <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-medium text-noir-800 mb-1.5">
                  {t('address')}
                </label>
                <textarea
                  id="address"
                  rows={4}
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  placeholder={t('address_placeholder')}
                  className={inputClass(!!errors.address)}
                />
                {errors.address && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.address}</p>
                )}
              </div>
            </div>
          </form>

          <aside className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-cream-200 p-6 sm:p-8 shadow-sm lg:sticky lg:top-28">
              <h2 className="font-display text-2xl font-semibold text-noir-900">
                {t('order_summary')}
              </h2>
              <div className="mt-5 space-y-4 max-h-80 overflow-y-auto">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-3 items-center">
                    <img
                      src={product.image}
                      alt=""
                      className="w-14 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-noir-900 truncate">
                        {product.name[lang]}
                      </p>
                      <p className="text-xs text-noir-600/70">
                        {t('qty_label')}: {quantity}
                      </p>
                    </div>
                    <span className="text-sm text-noir-800 whitespace-nowrap">
                      {formatToman(product.priceToman * quantity, lang)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-cream-200 flex items-center justify-between">
                <span className="text-noir-600">{t('subtotal')}</span>
                <span className="font-display text-2xl font-bold text-noir-900">
                  {formatToman(total, lang)}
                </span>
              </div>
              <p className="mt-2 text-xs text-green-700">{t('shipping_note')}</p>

              {phase === 'error' && (
                <p className="mt-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  {t('order_error')}
                </p>
              )}

              <button
                type="submit"
                disabled={phase === 'placing'}
                onClick={handleSubmit}
                className="mt-6 w-full flex items-center justify-center gap-2 bg-noir-950 text-champagne-400 rounded-full py-3.5 font-medium hover:bg-noir-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {phase === 'placing' ? t('placing_order') : t('place_order')}
                {phase !== 'placing' && <ArrowIcon size={18} />}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
