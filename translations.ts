export type Language = 'fa' | 'en';

import type { ProductCategory } from '@/types';

export const translations = {
  brandTagline: { fa: 'خانه مد و شکوه', en: 'House of Fashion & Grace' },
  nav_home: { fa: 'خانه', en: 'Home' },
  nav_shop: { fa: 'فروشگاه', en: 'Shop' },
  nav_bags: { fa: 'کیف زنانه', en: "Women's Bags" },
  nav_wShoes: { fa: 'کفش زنانه', en: "Women's Shoes" },
  nav_mShoes: { fa: 'کفش مردانه', en: "Men's Shoes" },
  nav_contact: { fa: 'تماس با ما', en: 'Contact' },

  hero_kicker: { fa: 'کالکشن پاییز و زمستان ۱۴۰۴', en: 'Autumn / Winter 2026 Collection' },
  hero_title_1: { fa: 'درخشش در', en: 'Shine in' },
  hero_title_2: { fa: 'هر جزئیات', en: 'Every Detail' },
  hero_subtitle: {
    fa: 'کیف و کفش‌های لوکس با طراحی هنری و مواد درجه‌یک — ساخته‌شده برای زنانی که چشم‌ها را به خود خیره می‌کنند.',
    en: 'Luxury bags and shoes crafted with artistic design and premium materials — made for those who turn heads.',
  },
  hero_cta: { fa: 'مشاهده کالکشن', en: 'Explore Collection' },
  hero_demo_badge: { fa: 'نسخه نمایشی — محصولات نمونه', en: 'Demo — sample products' },
  hero_scroll: { fa: 'اسکرول کنید', en: 'Scroll' },

  editorial_kicker: { fa: 'فلسفه کیا چارم', en: 'The KIA CHARM Philosophy' },
  editorial_title: { fa: 'هنر در هر دوخت، طلایی در هر جزئیات', en: 'Art in Every Stitch, Gold in Every Detail' },
  editorial_body: {
    fa: 'هر قطعه از کالکشن کیا چارم با دست ساخته می‌شود؛ از انتخاب چرم خام تا آخرین کوک. نتیجه، قطعه‌ای است که نسل‌ها می‌ماند.',
    en: 'Every piece in the KIA CHARM collection is crafted by hand — from selecting the raw leather to the final stitch. The result is a piece that lasts for generations.',
  },
  editorial_cta: { fa: 'کاوش در فروشگاه', en: 'Explore the Shop' },

  spotlight_kicker: { fa: 'قطعه‌ی امضا', en: 'Signature Piece' },
  spotlight_note: { fa: 'ساخته‌شده در ایتالیا با چرم ایتالیایی درجه‌یک', en: 'Made in limited ateliers with the finest leather' },
  spotlight_cta: { fa: 'افزودن قطعه‌ی امضا به سبد', en: 'Add the Signature Piece' },

  marquee_items: {
    fa: 'چرم ایتالیایی • طراحی دست‌دوز • ارسال رایگان • ضمانت اصالت •',
    en: 'Fine Leather • Hand Crafted • Free Shipping • Authenticity Guaranteed •',
  },

  select_color: { fa: 'انتخاب رنگ', en: 'Select Color' },
  select_size: { fa: 'انتخاب سایز', en: 'Select Size' },
  size_guide_note: { fa: 'سایزها مطابق استاندارد اروپا هستند', en: 'Sizes follow the European standard' },
  select_size_first: { fa: 'لطفاً ابتدا سایز را انتخاب کنید', en: 'Please select a size first' },
  quantity: { fa: 'تعداد', en: 'Quantity' },
  specifications: { fa: 'مشخصات و جنس', en: 'Specifications & Materials' },
  related_products: { fa: 'محصولات مشابه', en: 'You May Also Like' },
  back_to_shop: { fa: 'بازگشت به فروشگاه', en: 'Back to Shop' },
  product_not_found: { fa: 'محصول یافت نشد', en: 'Product not found' },
  crafted_note: {
    fa: 'هر قطعه به‌صورت دستی در کارگاه ما ساخته می‌شود.',
    en: 'Every piece is handcrafted in our atelier.',
  },

  shop_title: { fa: 'فروشگاه', en: 'Shop' },
  shop_subtitle: {
    fa: 'منتخبی از چرم اصیل و طراحی بی‌زمان',
    en: 'A selection of fine leather and timeless design',
  },
  all_products: { fa: 'همه محصولات', en: 'All Products' },

  cat_women_bags: { fa: 'کیف زنانه', en: "Women's Bags" },
  cat_women_bags_desc: { fa: 'کیف‌های دستی و دوشی چرم لوکس', en: 'Luxury leather handbags & shoulder bags' },
  cat_women_shoes: { fa: 'کفش زنانه', en: "Women's Shoes" },
  cat_women_shoes_desc: { fa: 'پاشنه‌های بلند و کالکشن‌های مجلسی', en: 'Heels and evening collections' },
  cat_men_shoes: { fa: 'کفش مردانه', en: "Men's Shoes" },
  cat_men_shoes_desc: { fa: 'چرم دست‌دوز برای آقایان شیک‌پوش', en: 'Hand-stitched leather for the modern gentleman' },
  view_category: { fa: 'مشاهده کالکشن', en: 'View Collection' },

  add_to_cart: { fa: 'افزودن به سبد', en: 'Add to Cart' },
  added_to_cart: { fa: 'به سبد افزوده شد', en: 'Added to Cart' },
  demo_product: { fa: 'محصول نمایشی', en: 'Demo product' },
  colors_label: { fa: 'رنگ‌ها:', en: 'Colors:' },
  details_label: { fa: 'جزئیات', en: 'Details' },

  cart_title: { fa: 'سبد خرید', en: 'Shopping Cart' },
  cart_empty: { fa: 'سبد خرید شما خالی است', en: 'Your cart is empty' },
  cart_empty_hint: { fa: 'از کالکشن ما دیدن فرمایید', en: 'Come explore our collection' },
  qty_label: { fa: 'تعداد', en: 'Quantity' },
  remove: { fa: 'حذف', en: 'Remove' },
  subtotal: { fa: 'جمع کل', en: 'Subtotal' },
  shipping_note: { fa: 'ارسال به سراسر ایران رایگان است', en: 'Shipping is free across Iran' },
  checkout_btn: { fa: 'ادامه پرداخت', en: 'Proceed to Checkout' },
  continue_shopping: { fa: 'ادامه خرید', en: 'Continue Shopping' },
  toman: { fa: 'تومان', en: 'Toman' },

  checkout_title: { fa: 'تسویه سفارش', en: 'Checkout' },
  checkout_subtitle: {
    fa: 'برای ثبت سفارش نمایشی، اطلاعات زیر را تکمیل کنید',
    en: 'Fill in your details to place this demo order',
  },
  full_name: { fa: 'نام و نام خانوادگی', en: 'Full Name' },
  phone: { fa: 'شماره تلفن', en: 'Phone Number' },
  address: { fa: 'آدرس کامل پستی', en: 'Full Shipping Address' },
  name_placeholder: { fa: 'مثلاً: سارا محمدی', en: 'e.g. Sara Mohammadi' },
  phone_placeholder: { fa: 'مثلاً: ۰۹۱۲۳۴۵۶۷۸۹', en: 'e.g. 0912 345 6789' },
  address_placeholder: { fa: 'شهر، خیابان، پلاک، واحد', en: 'City, street, number, unit' },
  place_order: { fa: 'ثبت سفارش (بدون پرداخت)', en: 'Place Order (no payment)' },
  placing_order: { fa: 'در حال ثبت سفارش…', en: 'Placing order…' },
  order_success_title: { fa: 'سفارش شما ثبت شد!', en: 'Your order has been placed!' },
  order_success_body: {
    fa: 'این یک سفارش نمایشی است و پرداختی انجام نمی‌شود. به‌زودی با شما تماس می‌گیریم.',
    en: 'This is a demo order — no payment has been taken. We will be in touch shortly.',
  },
  order_summary: { fa: 'خلاصه سفارش', en: 'Order Summary' },
  required_field: { fa: 'این فیلد الزامی است', en: 'This field is required' },
  invalid_phone: { fa: 'شماره تلفن نامعتبر است', en: 'Invalid phone number' },
  order_error: { fa: 'ثبت سفارش با خطا مواجه شد. لطفاً دوباره تلاش کنید.', en: 'Something went wrong placing the order. Please try again.' },

  footer_about: {
    fa: 'کیا چارم، خانه‌ی کیف و کفش‌های لوکس در ایران. طراحی‌هایی که هرگز از مد نمی‌افتند.',
    en: 'KIA CHARM — the home of luxury bags and shoes in Iran. Designs that never go out of style.',
  },
  footer_links: { fa: 'دسترسی سریع', en: 'Quick Links' },
  footer_contact: { fa: 'تماس', en: 'Contact' },
  footer_hours: { fa: 'شنبه تا پنجشنبه، ۱۰ تا ۲۰', en: 'Sat – Thu, 10:00 – 20:00' },
  footer_address: { fa: 'تهران، خیابان ولیعصر، مرکز خرید لوکس', en: 'Valiasr St., Luxury Shopping Center, Tehran' },
  footer_rights: { fa: 'تمام حقوق محفوظ است.', en: 'All rights reserved.' },
  footer_demo_note: {
    fa: 'این وب‌سایت یک نمونه‌ی نمایشی است و هیچ پرداخت واقعی انجام نمی‌شود.',
    en: 'This website is a demo prototype — no real payments are processed.',
  },
} as const satisfies Record<string, { fa: string; en: string }>;

export type TranslationKey = keyof typeof translations;

export const categoryLabel = (lang: Language, category: ProductCategory): string => {
  switch (category) {
    case 'women-bags':
      return translations.cat_women_bags[lang];
    case 'women-shoes':
      return translations.cat_women_shoes[lang];
    case 'men-shoes':
      return translations.cat_men_shoes[lang];
  }
};
