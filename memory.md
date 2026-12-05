# Project memory

## Product intent & audience

- KIA CHARM: luxury online fashion store for bags and shoes (women's bags, women's shoes, men's shoes).
- Persian-language-first audience (Iranian market); prices in Iranian Toman with Persian numerals (e.g. ۸٬۹۰۰٬۰۰۰).
- English is a secondary language option; Persian is the default with full RTL.
- Frontend prototype stage: sample/demo products, no payment integration; checkout saves orders to Supabase (orders table).
- All 12 sample products must be preserved; user explicitly forbids removing products or faking payment.

## Brand personality & voice

- Luxury, elegant, editorial — "cinematic fashion magazine" rather than generic e-commerce.
- Demo/prototype status communicated via badges on products, hero, and footer (Persian + English).
- Logo: custom KIA CHARM gold monogram emblem, also used as favicon.
- Craft/value messaging used as brand voice: marquee ribbon repeats "Fine Leather • Hand Crafted • Free Shipping • Authenticity Guaranteed".

## Visual design & UX direction

- Palette: black (primary dark), champagne gold (accents/shimmer/gradients), cream (light surfaces); refined in latest pass.
- Typography: Vazirmatn for Persian; Cormorant Garamond display serif for elegant headings/prices. Font import must appear first in CSS (build constraint).
- RTL-first: layout fully mirrored in Persian; language toggle flips direction and content via `Language` type from translations module.
- Homepage (fully redesigned): cinematic hero with B&W editorial fashion portrait, layered black gradient for readability, gold-silk photo in arched frame on desktop side panel, animated scroll indicator (hidden on mobile); trust strip; slow-scrolling champagne-gold marquee ribbon (pauses under reduced-motion); three category tiles with slow hover zoom and translucent index numerals (۰۱/02) warming to gold; "Signature Piece" spotlight (Zarin bag in arched couture frame with price, craft note, one-tap add-to-cart); philosophy/quote editorial band; shop grid with gold ornament divider.
- Product cards: hover slide-up "add to cart" over photo (always visible on touch), pill color badges, price under thin divider in display serif, soft hover lift/shadow, plus translucent inner frame revealed on photo hover (couture-plate feel).
- Cart: slide-out drawer with quantity controls, live total; cart state in React context.
- Checkout: name/phone/address with validation, order summary sidebar, explicit "no payment" order button.
- Mobile polish: smoothly scaling hero headline, scroll indicator hidden, centered section text on mobile vs aligned on desktop, category headlines use fading gold hairline instead of hard border.
- Icons via lucide-react; custom keyframe animation added for the marquee in CSS.
- Watch for Tailwind gradient class validity — an invalid gradient class broke the hero once.

## Decisions, constraints & rationale

- Supabase for order persistence; no fake payment gateway.
- Architecture: Language context + Cart context; shared translations module; product data and Supabase client as separate modules; `@/` path alias for imports.
- Luxury motion language: slow, soft transitions, hover zooms, and a slow marquee chosen to convey premium rhythm; respects reduced-motion.
- Signature spotlight links directly into working add-to-cart flow — premium sections must stay functional.

## Open questions & assumptions

- Currency formatting: Persian numerals assumed fine in English view too (Latin numerals undecided).
- No real inventory, image licensing, or shipping/logistics — all sample/editorial photography.
- No order review/admin UI for Supabase orders yet.
- Possible future: order status handling, real payment gateway, more categories/products.