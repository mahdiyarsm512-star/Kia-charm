import type { Product, ProductCategory, ProductSpec } from '@/types';

export const CATEGORIES: ProductCategory[] = ['women-bags', 'women-shoes', 'men-shoes'];

/* Shared craft/editorial gallery shots */
const CRAFT_SHOTS = {
  bagCraft:
    'https://images.pexels.com/photos/6538441/pexels-photo-6538441.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  leatherDetail:
    'https://images.pexels.com/photos/6660959/pexels-photo-6660959.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  atelier:
    'https://images.pexels.com/photos/13354699/pexels-photo-13354699.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  workshop:
    'https://images.pexels.com/photos/41397937/pexels-photo-41397937.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  foil:
    'https://images.pexels.com/photos/12884570/pexels-photo-12884570.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  briefcase:
    'https://images.pexels.com/photos/6649418/pexels-photo-6649418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

const BAG_SIZES = [34, 36, 38, 40];
export const SHOE_SIZES = [36, 37, 38, 39, 40, 41, 42, 43, 44];

const bagSpecs = (material: { fa: string; en: string }): ProductSpec[] => [
  {
    label: { fa: 'جنس', en: 'Material' },
    value: material,
  },
  {
    label: { fa: 'اندازه', en: 'Dimensions' },
    value: { fa: '۲۸ × ۲۰ × ۱۰ سانتی‌متر', en: '28 × 20 × 10 cm' },
  },
  {
    label: { fa: 'بند', en: 'Strap' },
    value: { fa: 'دستگیره و بند دوشی قابل تنظیم', en: 'Handle and adjustable shoulder strap' },
  },
  {
    label: { fa: 'بسته‌بندی', en: 'Packaging' },
    value: { fa: 'جعبه‌ی هدیه‌ی کیا چارم', en: 'KIA CHARM gift box' },
  },
];

const shoeSpecs = (material: { fa: string; en: string }, heel: { fa: string; en: string }): ProductSpec[] => [
  {
    label: { fa: 'جنس', en: 'Material' },
    value: material,
  },
  {
    label: { fa: 'پاشنه', en: 'Heel' },
    value: heel,
  },
  {
    label: { fa: 'زیره', en: 'Sole' },
    value: { fa: 'چرم طبیعی، دوخت دست', en: 'Natural leather, hand-stitched' },
  },
  {
    label: { fa: 'بسته‌بندی', en: 'Packaging' },
    value: { fa: 'جعبه‌ی هدیه‌ی کیا چارم', en: 'KIA CHARM gift box' },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'bag-noor',
    category: 'women-bags',
    image:
      'https://images.pexels.com/photos/27835299/pexels-photo-27835299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/27835299/pexels-photo-27835299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/31929486/pexels-photo-31929486.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.bagCraft,
      CRAFT_SHOTS.leatherDetail,
    ],
    priceToman: 8_900_000,
    name: { fa: 'کیف دستی نور', en: 'Noor Handbag' },
    description: {
      fa: 'کیف دستی چرم با زنجیر طلایی؛ ترکیبی از ظرافت و شکوه برای مهمانی‌های شب. فضای داخلی جادار و آستر ابریشمی، آن را به همراهی ایده‌آل برای شب‌های خاص تبدیل می‌کند.',
      en: 'Leather handbag with a golden chain; elegance and grandeur for evening occasions. A roomy interior and silk lining make it the perfect companion for special nights.',
    },
    colors: [
      { fa: 'سفید', en: 'White' },
      { fa: 'طلایی', en: 'Gold' },
    ],
    specs: bagSpecs({ fa: 'چرم ایتالیایی و زنجیر آب‌طلا', en: 'Italian leather with gold-plated chain' }),
  },
  {
    id: 'bag-golbahar',
    category: 'women-bags',
    image:
      'https://images.pexels.com/photos/8989582/pexels-photo-8989582.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/8989582/pexels-photo-8989582.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/12373441/pexels-photo-12373441.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.bagCraft,
      CRAFT_SHOTS.foil,
    ],
    priceToman: 6_450_000,
    name: { fa: 'کیف دوشی گل‌بهار', en: 'Golbahar Shoulder Bag' },
    description: {
      fa: 'کیف دوشی بژ با دستگیره‌های بامبو و دستبند تزئینی؛ سبک و شیک. وزن کم و فرم نرم آن برای استفاده‌ی روزمره و مهمانی‌های نیم‌روز عالی است.',
      en: 'Beige shoulder bag with bamboo handles and a decorative bracelet; light and chic. Its light weight and soft shape are perfect for everyday use and daytime events.',
    },
    colors: [
      { fa: 'بژ', en: 'Beige' },
      { fa: 'کرم', en: 'Cream' },
    ],
    specs: bagSpecs({ fa: 'چرم گاوی نرم با دستگیره بامبو', en: 'Soft calfskin with bamboo handle' }),
  },
  {
    id: 'bag-zarin',
    category: 'women-bags',
    image:
      'https://images.pexels.com/photos/29064591/pexels-photo-29064591.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/29064591/pexels-photo-29064591.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/21897141/pexels-photo-21897141.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.leatherDetail,
      CRAFT_SHOTS.bagCraft,
    ],
    priceToman: 12_800_000,
    name: { fa: 'کیف چرم زرین', en: 'Zarin Leather Bag' },
    description: {
      fa: 'چرم دست‌دوز با قفل برنجی؛ روی صندلی عتیقه‌نشین، جواهر خانه‌ی شما. قطعه‌ی امضای کیا چارم با دوخت دستی و جزئیات برنجی که با گذر زمان زیباتر می‌شود.',
      en: 'Hand-stitched leather with a brass clasp; a jewel for your wardrobe. The KIA CHARM signature piece with hand-stitching and brass details that only get better with age.',
    },
    colors: [
      { fa: 'قهوه‌ای', en: 'Brown' },
      { fa: 'مشکی', en: 'Black' },
    ],
    specs: bagSpecs({ fa: 'چرم گیاهی دباغی‌شده با سخت‌افزار برنجی', en: 'Vegetable-tanned leather with brass hardware' }),
  },
  {
    id: 'bag-tara',
    category: 'women-bags',
    image:
      'https://images.pexels.com/photos/12501334/pexels-photo-12501334.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/12501334/pexels-photo-12501334.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/22434759/pexels-photo-22434759.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.briefcase,
      CRAFT_SHOTS.foil,
    ],
    priceToman: 9_750_000,
    name: { fa: 'ست کیف و شال تارا', en: 'Tara Bag & Scarf Set' },
    description: {
      fa: 'ست کیف و کیف‌پول همراه با شال ابریشمی؛ هدیه‌ای کامل برای خوش‌سلیقه‌ها. هر سه قطعه با هم طراحی شده‌اند تا ستونی هماهنگ و لوکس بسازند.',
      en: 'Bag and wallet set with a silk scarf; a complete gift for the stylish. All three pieces are designed together for a perfectly coordinated, luxurious set.',
    },
    colors: [
      { fa: 'کرم', en: 'Cream' },
      { fa: 'طلایی', en: 'Gold' },
    ],
    specs: bagSpecs({ fa: 'چرم سافاری با شال ابریشمی', en: 'Saffiano leather with silk scarf' }),
  },
  {
    id: 'shoe-tala',
    category: 'women-shoes',
    image:
      'https://images.pexels.com/photos/12687623/pexels-photo-12687623.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/12687623/pexels-photo-12687623.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/27023941/pexels-photo-27023941.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.atelier,
      CRAFT_SHOTS.workshop,
    ],
    priceToman: 7_600_000,
    name: { fa: 'پاشنه طلای طلا', en: 'Tala Golden Heels' },
    description: {
      fa: 'پاشنه‌های بلند طلایی با نگین‌های درخشان؛ درخششی بی‌نظیر در مجلس. کفی نرم و حالت ارگونومیک پاشنه برای راحتی در شب‌های طولانی.',
      en: 'Golden heels with sparkling crystals; unmatched shine at any event. Soft insole and ergonomic heel shape for comfort through long evenings.',
    },
    colors: [
      { fa: 'طلایی', en: 'Gold' },
    ],
    sizes: SHOE_SIZES.slice(2, 8),
    specs: shoeSpecs(
      { fa: 'چرم متالیک با نگین‌های کریستالی', en: 'Metallic leather with crystal embellishments' },
      { fa: '۹ سانتی‌متر', en: '9 cm' },
    ),
  },
  {
    id: 'shoe-shab',
    category: 'women-shoes',
    image:
      'https://images.pexels.com/photos/17826424/pexels-photo-17826424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/17826424/pexels-photo-17826424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/4376757/pexels-photo-4376757.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.workshop,
      CRAFT_SHOTS.atelier,
    ],
    priceToman: 6_900_000,
    name: { fa: 'پاشنه مشکی شب', en: 'Shab Black Heels' },
    description: {
      fa: 'پاشنه مشکی با زنجیر ظریف؛ انتخاب کلاسیک برای لباس شب. طراحی ساده و بی‌زمان که با هر استایلی هماهنگ می‌شود.',
      en: 'Black heels with a delicate chain; the classic choice for evening wear. A timeless, minimal design that pairs with any look.',
    },
    colors: [
      { fa: 'مشکی', en: 'Black' },
    ],
    sizes: SHOE_SIZES.slice(2, 8),
    specs: shoeSpecs(
      { fa: 'چرم براق مشکی با زنجیر ظریف', en: 'Glossy black leather with delicate chain' },
      { fa: '۸ سانتی‌متر', en: '8 cm' },
    ),
  },
  {
    id: 'shoe-maral',
    category: 'women-shoes',
    image:
      'https://images.pexels.com/photos/13663603/pexels-photo-13663603.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/13663603/pexels-photo-13663603.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/12173376/pexels-photo-12173376.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.atelier,
      CRAFT_SHOTS.workshop,
    ],
    priceToman: 8_200_000,
    name: { fa: 'پاشنه نگین‌دار مرال', en: 'Maral Crystal Heels' },
    description: {
      fa: 'پاشنه سفید با نگین‌های رودسته‌کاری؛ سبک و راحت برای مراسم‌های طولانی. کفی طبی و پاشنه‌ی متعادل برای ایستادن‌های طولانی.',
      en: 'White heels with rhinestone detailing; light and comfortable for long events. Anatomic insole and balanced heel for extended wear.',
    },
    colors: [
      { fa: 'سفید', en: 'White' },
    ],
    sizes: SHOE_SIZES.slice(2, 8),
    specs: shoeSpecs(
      { fa: 'ساتن سفید با نگین‌های دست‌نشانده', en: 'White satin with hand-set rhinestones' },
      { fa: '۷ سانتی‌متر', en: '7 cm' },
    ),
  },
  {
    id: 'shoe-ladan',
    category: 'women-shoes',
    image:
      'https://images.pexels.com/photos/15792209/pexels-photo-15792209.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/15792209/pexels-photo-15792209.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/27023941/pexels-photo-27023941.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.workshop,
      CRAFT_SHOTS.foil,
    ],
    priceToman: 5_950_000,
    name: { fa: 'پاشنه قرمز لادن', en: 'Ladan Red Heels' },
    description: {
      fa: 'پاشنه قرمز جذاب با طراحی مینیمال؛ جرئتی برای استایل روزمره‌ی شیک. فرم نوک‌تیز و پاشنه‌ی بلوک برای ثبات بیشتر.',
      en: 'Bold red heels with a minimal design; a daring touch to a chic everyday look. Pointed toe and block heel for extra stability.',
    },
    colors: [
      { fa: 'قرمز', en: 'Red' },
    ],
    sizes: SHOE_SIZES.slice(2, 8),
    specs: shoeSpecs(
      { fa: 'چرم قرمز مات', en: 'Matte red leather' },
      { fa: '۶ سانتی‌متر، پاشنه بلوک', en: '6 cm, block heel' },
    ),
  },
  {
    id: 'mshoe-oxford',
    category: 'men-shoes',
    image:
      'https://images.pexels.com/photos/15557047/pexels-photo-15557047.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/15557047/pexels-photo-15557047.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/15557045/pexels-photo-15557045.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.atelier,
      CRAFT_SHOTS.leatherDetail,
    ],
    priceToman: 11_400_000,
    name: { fa: 'کفش آکسفورد مشکی', en: 'Black Oxford Shoes' },
    description: {
      fa: 'آکسفورد چرم مشکی براق؛ استاندارد رسمی‌ترین جلسات کاری. رویه‌ی یک‌تکه و دوخت بند برای ظاهری تمیز و رسمی.',
      en: 'Polished black leather Oxfords; the standard for the most formal meetings. A one-piece upper and closed lacing for a clean, formal look.',
    },
    colors: [
      { fa: 'مشکی', en: 'Black' },
    ],
    sizes: SHOE_SIZES.slice(3),
    specs: shoeSpecs(
      { fa: 'چرم گاوی براق مشکی', en: 'Polished black calfskin' },
      { fa: '۲ سانتی‌متر', en: '2 cm' },
    ),
  },
  {
    id: 'mshoe-brogue',
    category: 'men-shoes',
    image:
      'https://images.pexels.com/photos/6764994/pexels-photo-6764994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/6764994/pexels-photo-6764994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/8159427/pexels-photo-8159427.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.workshop,
      CRAFT_SHOTS.leatherDetail,
    ],
    priceToman: 12_900_000,
    name: { fa: 'کفش بروگ قهوه‌ای', en: 'Brown Brogue Shoes' },
    description: {
      fa: 'بروگ چرم قهوه‌ای با دوخت تزئینی؛ همراهِ کت‌وشلوار و استایل کژوال. سوراخ‌کاری‌های سنتی و پاشنه‌ی چوبی لایه‌دار.',
      en: 'Brown leather brogues with decorative stitching; pairs with suits or casual looks. Traditional perforations and layered wooden heel.',
    },
    colors: [
      { fa: 'قهوه‌ای', en: 'Brown' },
    ],
    sizes: SHOE_SIZES.slice(3),
    specs: shoeSpecs(
      { fa: 'چرم قهوه‌ای با دوخت تزئینی', en: 'Brown leather with decorative broguing' },
      { fa: '۳ سانتی‌متر', en: '3 cm' },
    ),
  },
  {
    id: 'mshoe-monarch',
    category: 'men-shoes',
    image:
      'https://images.pexels.com/photos/9388515/pexels-photo-9388515.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/9388515/pexels-photo-9388515.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/30576967/pexels-photo-30576967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.atelier,
      CRAFT_SHOTS.workshop,
    ],
    priceToman: 10_600_000,
    name: { fa: 'کفش منارک چرم', en: 'Monarch Leather Shoes' },
    description: {
      fa: 'طراحی مونوکروم و بی‌زمان؛ چرمی که با گذر زمان زیباتر می‌شود. فرم کلاسیک دراپر با زیره‌ی انعطاف‌پذیر برای راحتی تمام‌روز.',
      en: 'Timeless monochrome design; leather that only gets better with age. A classic derby shape with flexible sole for all-day comfort.',
    },
    colors: [
      { fa: 'مشکی', en: 'Black' },
      { fa: 'قهوه‌ای', en: 'Brown' },
    ],
    sizes: SHOE_SIZES.slice(3),
    specs: shoeSpecs(
      { fa: 'چرم طبیعی مونوکروم', en: 'Natural monochrome leather' },
      { fa: '۲.۵ سانتی‌متر', en: '2.5 cm' },
    ),
  },
  {
    id: 'mshoe-atlas',
    category: 'men-shoes',
    image:
      'https://images.pexels.com/photos/8159427/pexels-photo-8159427.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/8159427/pexels-photo-8159427.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/6764994/pexels-photo-6764994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      CRAFT_SHOTS.workshop,
      CRAFT_SHOTS.bagCraft,
    ],
    priceToman: 9_800_000,
    name: { fa: 'کفش اطلس جیر', en: 'Atlas Suede Shoes' },
    description: {
      fa: 'جیر نرم قهوه‌ای با رویه‌ی منحنی؛ راحتی چرم برای هر روز هفته. حالت اسپرت‌تر و انعطاف بالا برای استایل روزمره.',
      en: 'Soft brown suede with a curved upper; leather comfort for every day. A sportier shape with high flexibility for everyday style.',
    },
    colors: [
      { fa: 'قهوه‌ای', en: 'Brown' },
      { fa: 'کرم', en: 'Cream' },
    ],
    sizes: SHOE_SIZES.slice(3),
    specs: shoeSpecs(
      { fa: 'جیر نرم قهوه‌ای', en: 'Soft brown suede' },
      { fa: '۲.۵ سانتی‌متر', en: '2.5 cm' },
    ),
  },
];

export const getProductById = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);

export const getRelatedProducts = (product: Product, count = 4): Product[] =>
  PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id)
    .concat(PRODUCTS.filter((p) => p.category !== product.category))
    .slice(0, count);
