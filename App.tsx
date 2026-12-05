import { useState, useEffect } from 'react';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { CartProvider } from '@/cart/CartContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { HomePage } from '@/pages/HomePage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { ProductPage } from '@/pages/ProductPage';
import { getProductById } from '@/data/products';

type Route =
  | { name: 'home' }
  | { name: 'product'; productId: string }
  | { name: 'checkout' };

function navigateToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function StoreShell() {
  const [route, setRoute] = useState<Route>({ name: 'home' });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route.name, route.name === 'product' ? route.productId : '']);

  const handleNavigate = (target: string) => {
    if (target.startsWith('product-')) {
      setRoute({ name: 'product', productId: target.slice('product-'.length) });
      return;
    }
    if (route.name !== 'home') {
      setRoute({ name: 'home' });
      window.setTimeout(() => navigateToSection(target), 80);
    } else {
      navigateToSection(target);
    }
  };

  const product = route.name === 'product' ? getProductById(route.productId) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-cream-50">
      <Header
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
      />
      <div className="flex-1">
        {route.name === 'product' && product ? (
          <ProductPage product={product} onBackToShop={() => handleNavigate('shop')} />
        ) : route.name === 'checkout' ? (
          <CheckoutPage onBackToShop={() => handleNavigate('shop')} />
        ) : (
          <HomePage onNavigate={handleNavigate} />
        )}
      </div>
      <Footer onNavigate={handleNavigate} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setRoute({ name: 'checkout' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <StoreShell />
      </CartProvider>
    </LanguageProvider>
  );
}
