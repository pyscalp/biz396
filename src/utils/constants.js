import { Home, Info, Car, Image, Mail, Facebook, Instagram, Youtube, Phone, MapPin, Clock, Users, DollarSign, Settings, Star } from 'lucide-react';

/**
 * @typedef {Object} NavLinkItem
 * @property {string} name - The display name of the navigation link.
 * @property {string} path - The path for the navigation link.
 */

/**
 * @typedef {Object} SocialLinkItem
 * @property {string} name - The name of the social media platform.
 * @property {React.ComponentType} icon - The Lucide React icon component.
 * @property {string} url - The URL to the social media profile.
 */

/**
 * @typedef {Object} ServiceItem
 * @property {string} title - The title of the service.
 * @property {string} description - A brief description of the service.
 * @property {React.ComponentType} icon - The Lucide React icon component representing the service.
 */

/**
 * @typedef {Object} GalleryImageItem
 * @property {string} src - The source path of the image.
 * @property {string} alt - The alt text for the image.
 * @property {string} category - The category of the image.
 */

/**
 * @typedef {Object} TestimonialItem
 * @property {string} name - The name of the person giving the testimonial.
 * @property {string} quote - The testimonial quote.
 */

/**
 * Navigation links for the website.
 * @type {NavLinkItem[]}
 */
export const NAV_LINKS = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Galeri', path: '/gallery' },
  { name: 'Kontak', path: '/contact' },
];

/**
 * Social media links for the footer.
 * @type {SocialLinkItem[]}
 */
export const SOCIAL_LINKS = [
  { name: 'Facebook', icon: Facebook, url: 'https://facebook.com/dealerhonda' },
  { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/dealerhonda' },
  { name: 'YouTube', icon: Youtube, url: 'https://youtube.com/dealerhonda' },
];

/**
 * Data for services offered.
 * @type {ServiceItem[]}
 */
export const SERVICES_DATA = [
  {
    title: 'Penjualan Mobil Baru',
    description: 'Temukan model Honda terbaru dengan penawaran terbaik dan proses yang mudah.',
    icon: Car,
  },
  {
    title: 'Layanan Purna Jual',
    description: 'Perawatan rutin, perbaikan, dan suku cadang asli untuk menjaga performa mobil Anda.',
    icon: Settings,
  },
  {
    title: 'Test Drive',
    description: 'Rasakan langsung sensasi berkendara mobil Honda impian Anda sebelum membeli.',
    icon: Star,
  },
  {
    title: 'Pembiayaan & Asuransi',
    description: 'Solusi pembiayaan fleksibel dan pilihan asuransi komprehensif untuk kenyamanan Anda.',
    icon: DollarSign,
  },
];

/**
 * Data for gallery images.
 * @type {GalleryImageItem[]}
 */
export const GALLERY_IMAGES = [
  { src: '/images/gallery-1.svg', alt: 'Honda CR-V', category: 'SUV' },
  { src: '/images/gallery-2.svg', alt: 'Honda Civic', category: 'Sedan' },
  { src: '/images/gallery-3.svg', alt: 'Honda Brio', category: 'Hatchback' },
  { src: '/images/gallery-4.svg', alt: 'Honda HR-V', category: 'SUV' },
  { src: '/images/gallery-5.svg', alt: 'Honda City', category: 'Sedan' },
  { src: '/images/gallery-6.svg', alt: 'Honda Jazz', category: 'Hatchback' },
];

/**
 * Data for customer testimonials.
 * @type {TestimonialItem[]}
 */
export const TESTIMONIALS = [
  {
    name: 'Budi Santoso',
    quote: 'Pelayanan di Dealer Honda sangat memuaskan. Proses pembelian cepat dan stafnya ramah serta sangat membantu. Mobil impian saya akhirnya terwujud!',
  },
  {
    name: 'Siti Aminah',
    quote: 'Saya sangat merekomendasikan Dealer Honda ini. Pilihan mobilnya lengkap, dan layanan purna jualnya juga top. Selalu puas setiap kali servis.',
  },
  {
    name: 'Joko Susilo',
    quote: 'Pengalaman test drive yang luar biasa. Staf menjelaskan fitur mobil dengan detail dan sangat profesional. Terima kasih Dealer Honda!',
  },
];

/**
 * Contact information.
 */
export const CONTACT_INFO = {
  address: 'Jl. Raya Utama No. 123, Jakarta, Indonesia',
  phone: '(021) 123-4567',
  email: 'info@dealerhonda.com',
  hours: 'Senin - Sabtu: 09:00 - 17:00',
};