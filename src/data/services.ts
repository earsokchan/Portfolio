// ==============================================================================
// SERVICES & CAPABILITIES DATA REPOSITORY
// 12-column bento grid items in diverse sizes and color blocks.
// ==============================================================================

export type ServiceBgVariant = 'cream' | 'ink' | 'red' | 'white';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  features: string[];
  colSpanDesktop: string; // Tailwind grid span, e.g. 'lg:col-span-8'
  colSpanTablet: string;  // e.g. 'md:col-span-6'
  bgVariant: ServiceBgVariant;
  iconName: 'Code2' | 'CreditCard' | 'Gauge' | 'Layers' | 'Smartphone' | 'ShieldCheck' | 'Layout' | 'Sparkles';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack-saas',
    number: '01',
    title: 'Web Apps & Digital Products',
    tag: 'Full-Stack Development',
    description:
      'Building modern, full-stack web applications using React, Next.js, TypeScript, and Node.js. From clean frontends to reliable APIs and databases—turned from idea to live product.',
    features: [
      'Clean, maintainable full-stack code',
      'User accounts, dashboards & admin panels',
      'Scalable REST APIs & database design',
    ],
    colSpanDesktop: 'lg:col-span-8',
    colSpanTablet: 'md:col-span-12',
    bgVariant: 'ink',
    iconName: 'Layers',
  },
  {
    id: 'fintech-payments',
    number: '02',
    title: 'Payment Integrations',
    tag: 'Bakong KHQR & ABA PayWay',
    description:
      'Connecting local and international payment systems like Bakong KHQR and ABA PayWay directly into your web apps with real-time verification and smooth checkout flows.',
    features: [
      'Dynamic KHQR code generation',
      'Real-time payment status callbacks',
      'Secure transaction validation',
    ],
    colSpanDesktop: 'lg:col-span-4',
    colSpanTablet: 'md:col-span-12',
    bgVariant: 'red',
    iconName: 'CreditCard',
  },
  {
    id: 'free-templates',
    number: '03',
    title: 'Free Themes & Website Templates',
    tag: 'HTML5 / CSS3 / JavaScript',
    description:
      'Creating responsive, ready-to-use website templates and starter themes for cafes, retail stores, and developers. Built with clean HTML, CSS, and JavaScript—free to use and customize.',
    features: [
      'Clean HTML5, CSS3 & vanilla JavaScript',
      'Mobile-first responsive layouts',
      'Easy to customize and deploy anywhere',
    ],
    colSpanDesktop: 'lg:col-span-6',
    colSpanTablet: 'md:col-span-12',
    bgVariant: 'cream',
    iconName: 'Layout',
  },
  {
    id: 'pos-realtime',
    number: '04',
    title: 'POS & Business Systems',
    tag: 'Retail & Management',
    description:
      'Practical point-of-sale and management systems designed for real daily operations—receipt printing, inventory tracking, sales reports, and multi-branch support.',
    features: [
      'Fast checkout & order management',
      'Receipt printer & barcode support',
      'Real-time stock & sales tracking',
    ],
    colSpanDesktop: 'lg:col-span-6',
    colSpanTablet: 'md:col-span-12',
    bgVariant: 'white',
    iconName: 'Code2',
  },
  {
    id: 'performance-seo',
    number: '05',
    title: 'Speed & SEO Optimization',
    tag: 'Performance',
    description:
      'Making websites load fast, feel smooth, and rank better on search engines through clean code, optimized images, and smart caching.',
    features: [
      'Fast loading across all devices',
      'Smooth scrolling & animations',
      'Clean SEO-friendly markup',
    ],
    colSpanDesktop: 'lg:col-span-6',
    colSpanTablet: 'md:col-span-12',
    bgVariant: 'white',
    iconName: 'Gauge',
  },
  {
    id: 'pwa-mobile',
    number: '06',
    title: 'Responsive & Mobile-First UI',
    tag: 'Cross-Device Experience',
    description:
      'Designing interfaces that look sharp and work seamlessly on phones, tablets, and desktops—plus installable web apps with offline-friendly features.',
    features: [
      'Works smoothly on mobile & desktop',
      'Installable Progressive Web Apps (PWA)',
      'Intuitive, user-friendly navigation',
    ],
    colSpanDesktop: 'lg:col-span-6',
    colSpanTablet: 'md:col-span-12',
    bgVariant: 'ink',
    iconName: 'Smartphone',
  },
];

