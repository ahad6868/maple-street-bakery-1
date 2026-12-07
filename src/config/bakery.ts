export interface MenuItem {
  id: 'sourdough' | 'cinnamon-bun' | 'carrot-cake';
  index: string;
  name: string;
  price: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
}

export const BAKERY_INFO = {
  name: 'Maple Street Bakery',
  wordmarkMain: 'MAPLE STREET',
  wordmarkSub: 'BAKERY',
  conceptTitle: 'MAPLE STREET — MADE WITH WARMTH',
  location: 'Manchester, UK',
  headline: 'GOOD THINGS TAKE A LITTLE TIME.',
  supportingLine: 'Freshly baked bread, cakes and pastries, made with warmth in Manchester.',
  aboutDescription:
    'A family-owned bakery serving freshly baked bread, cakes and pastries.',
  hours: [
    { days: 'Tuesday to Sunday', time: '8am–4pm', isClosed: false },
    { days: 'Monday', time: 'Closed', isClosed: true },
  ],
} as const;

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: 'sourdough',
    index: '01',
    name: 'Sourdough',
    price: '£4.50',
    image: '/src/assets/images/menu_sourdough_loaf_1796556191151.jpg',
    imageAlt: 'Artisan crusty sourdough loaf sliced on warm travertine stone and linen',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'cinnamon-bun',
    index: '02',
    name: 'Cinnamon Bun',
    price: '£3',
    image: '/src/assets/images/menu_cinnamon_bun_1796556192346.jpg',
    imageAlt: 'Freshly baked braided cinnamon bun with caramelized glaze on stoneware',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'carrot-cake',
    index: '03',
    name: 'Carrot Cake',
    price: '£3.80',
    image: '/src/assets/images/menu_carrot_cake_1796556191637.jpg',
    imageAlt: 'Layered slice of artisan carrot cake with cream frosting on ceramic plate',
    aspectClass: 'aspect-[4/3]',
  },
] as const;

export const GALLERY_IMAGES = {
  hero: {
    src: '/src/assets/images/hero_maple_bakery_1796556190797.jpg',
    alt: 'Freshly baked sourdough loaves and golden pastries on a warm wooden baker table in morning light',
  },
  oven: {
    src: '/src/assets/images/oven_artisan_crust_1796556190973.jpg',
    alt: 'Freshly baked sourdough loaves and pastries cooling on an iron and wood baker rack',
  },
  story: {
    src: '/src/assets/images/story_hands_dough_1796556192720.jpg',
    alt: 'Baker hands gently folding rested dough on a seasoned maple workbench',
  },
} as const;

/**
 * WHATSAPP CAKE-ORDER ENQUIRY CONFIGURATION
 * Replace `configuredPhoneNumber` with the bakery's live WhatsApp number
 * in international format without '+' or spaces (e.g. '447123456789').
 * Leave empty to keep the clearly labelled configurable placeholder active.
 */
export const WHATSAPP_CONFIG = {
  configuredPhoneNumber: '',
  placeholderLabel: '+44 7XXX XXXXXX (Configurable Placeholder)',
  defaultMessage:
    'Hello Maple Street Bakery, I would like to enquire about ordering a cake.',
} as const;

export function sanitizeWhatsAppDigits(input: string): string {
  return input.replace(/[^\d]/g, '');
}

export function buildWhatsAppEnquiryUrl(phoneDigits: string, message: string): string {
  const cleanDigits = sanitizeWhatsAppDigits(phoneDigits);
  const encodedText = encodeURIComponent(message.trim() || WHATSAPP_CONFIG.defaultMessage);
  return `https://wa.me/${cleanDigits}?text=${encodedText}`;
}
