// ==============================================================================
// PROJECTS DATA REPOSITORY
// All 11 projects from Ear Sokchan's production & open-source catalog.
// ==============================================================================

import builwareAdminPoster from '../assets/builware_admin_poster.png';
import gpsSpeedCamPoster from '../assets/Poster@2x.png';
import gssCambodiaPoster from '../assets/gss_cambodia_poster.png';
import builwarePosPoster from '../assets/builware_pos_poster.png';
import schoolManagementPoster from '../assets/school_management_poster.png';
import targetStorePoster from '../assets/target_store_poster.png';
import bantobchuolPoster from '../assets/bantobchuol_poster.png';
import kottraKangeaPoster from '../assets/kottrakangea_poster.png';
import dlSystemPoster from '../assets/dl_system_poster.png';
import theLittleCafePoster from '../assets/thelittlacafe_poster.png';
import portfolioPoster from '../assets/portfolio_poster.png';

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  metrics?: string;
  badge?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'builware-saas',
    number: '01',
    title: 'Builware Platform',
    category: 'E-Commerce SaaS Ecosystem',
    year: '2024 - 2025',
    tagline: 'Multi-store e-commerce and inventory platform built for local businesses.',
    description:
      'My own platform helping shops manage products, orders, and sales in one place—with built-in ABA PayWay and Bakong KHQR payment support.',
    highlights: [
      'Multi-tenant storefronts & unified merchant admin console',
      'ABA PayWay & Bakong KHQR dynamic QR payment settlement',
      'Real-time sales, inventory & order tracking webhooks',
    ],
    tags: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'ABA PayWay', 'Bakong KHQR'],
    liveUrl: 'https://www.builware.app/',
    githubUrl: 'https://github.com/earsokchan',
    image: builwareAdminPoster,
    metrics: '$250k+ GMV Processed',
    badge: 'FEATURED SAAS',
  },
  {
    id: 'gps-speed-cam',
    number: '02',
    title: 'GPS Speed Cam (Orbit 360)',
    category: 'GPS Video Camera App',
    year: '2024',
    tagline: 'Camera web app that overlays live GPS speed directly on video.',
    description:
      'A web camera app that records video with real-time GPS speed on screen. Track current, max, and average speed plus trip distance across Video, Dual Cam, 360°, and 4K modes.',
    highlights: [
      'Live GPS speed readout with ±5m lock accuracy',
      'Trip stats: current, max, avg speed & distance',
      'Dual-cam capture & Three.js 360° panoramic viewer',
      '4K video recording with quick thumb controls',
    ],
    tags: ['Next.js 16', 'React 19', 'Three.js', 'TypeScript', 'Tailwind CSS', 'PWA'],
    liveUrl: 'https://camera360-theta.vercel.app/',
    githubUrl: 'https://github.com/earsokchan',
    image: gpsSpeedCamPoster,
    metrics: '4K 60fps Telemetry',
    badge: 'WEBGL & CAMERA',
  },
  {
    id: 'gss-cambodia',
    number: '03',
    title: 'GSS Cambodia',
    category: 'Corporate Enterprise Portal',
    year: '2023 - 2024',
    tagline: 'Modern, responsive website showcasing GSS Cambodia security services.',
    description:
      'A clean, responsive website built for GSS Cambodia featuring their security services, interactive hero banners, and a fast browsing experience on mobile and desktop.',
    highlights: [
      'Next.js serverless SSR architecture with sub-second loading',
      'Pixel-perfect responsive layout & custom physics motion',
      'Interactive security solutions & product catalog suite',
    ],
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    liveUrl: 'https://gss-cambodia.vercel.app/',
    githubUrl: 'https://github.com/earsokchan',
    image: gssCambodiaPoster,
    metrics: '500+ Enterprise Users',
    badge: 'CORPORATE PORTAL',
  },
  {
    id: 'builware-pos',
    number: '04',
    title: 'Builware POS',
    category: 'Point of Sale System',
    year: '2024',
    tagline: 'Easy-to-use POS and store management system for daily sales.',
    description:
      'A web-based point-of-sale system made for fast checkout, barcode scanning, receipt printing, inventory tracking, and clear daily sales reports.',
    highlights: [
      'Instant split-second barcode billing & ESC/POS receipts',
      'Live multi-warehouse inventory & low-stock alerts',
      'Offline cashier mode with automatic background sync',
    ],
    tags: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'Chart.js', 'WebUSB'],
    liveUrl: 'https://demo.builware.app/dashboard',
    githubUrl: 'https://github.com/earsokchan',
    image: builwarePosPoster,
    metrics: '< 1.5s Checkout Cycle',
    badge: 'RETAIL POS',
  },
  {
    id: 'school-sms',
    number: '05',
    title: 'Hun Sen Kampong Tralach High School',
    category: 'School Management System',
    year: '2024',
    tagline: 'School portal for student records, grades, and Khmer/English news.',
    description:
      'A dynamic school website and management system for handling student enrollment, grades, teachers, transcripts, and school news in both Khmer and English.',
    highlights: [
      'Comprehensive academic records & grading suite',
      'Bilingual Khmer / English (i18n) localization',
      'Automated transcript PDF generation and certificate export',
    ],
    tags: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'i18n', 'Tailwind CSS'],
    liveUrl: 'https://sms.builware.app/en',
    githubUrl: 'https://github.com/earsokchan/School-Management-System-Dynamic-School-Website',
    image: schoolManagementPoster,
    metrics: '2,000+ Students Managed',
    badge: 'EDTECH PLATFORM',
  },
  {
    id: 'target-store',
    number: '06',
    title: 'Target Store Online Shop',
    category: 'E-Commerce & Fashion',
    year: '2023',
    tagline: 'Online clothing store with variants, cart, and Bakong KHQR checkout.',
    description:
      'A modern online fashion store with product filtering, size and color options, a smooth shopping cart, and quick Bakong KHQR checkout for customers.',
    highlights: [
      'Dynamic multi-attribute filters & real-time variant selectors',
      'Seamless Bakong KHQR checkout with instant confirmation',
      'Admin catalog management with bulk product import',
    ],
    tags: ['React.js', 'Bootstrap', 'Node.js', 'MySQL', 'KHQR API'],
    liveUrl: 'https://www.targetclothe.com/',
    githubUrl: 'https://github.com/earsokchan',
    image: targetStorePoster,
    metrics: '99.8% Payment Accuracy',
    badge: 'FASHION COMMERCE',
  },
  {
    id: 'bantobchuol',
    number: '07',
    title: 'Bantobchuol System',
    category: 'Room Rental Management',
    year: '2023',
    tagline: 'Rental room management system for contracts, utilities, and invoices.',
    description:
      'A practical web app for landlords to manage rooms, tenant contracts, automatic water and electricity billing from meter readings, and monthly invoices.',
    highlights: [
      'Automatic utility & electricity/water meter formula calculation',
      'Monthly digital invoice & receipt PDF generator',
      'Tenant contract timeline & security deposit tracking',
    ],
    tags: ['React.js', 'Express', 'MongoDB', 'i18n', 'Node.js'],
    liveUrl: 'https://bantobchuol.vercel.app/',
    githubUrl: 'https://github.com/earsokchan',
    image: bantobchuolPoster,
    metrics: '1,200+ Leases Logged',
    badge: 'PROPTECH SYSTEM',
  },
  {
    id: 'kottrakangea',
    number: '08',
    title: 'KottraKangea',
    category: 'Developer Productivity SaaS',
    year: '2024',
    tagline: 'Simple task and sprint tracker for organizing projects and teams.',
    description:
      'A clean task management web app that helps teams organize work, assign tasks, track progress on boards, and stay on top of project deadlines.',
    highlights: [
      'Kanban boards & sprint task management with drag-and-drop',
      'Real-time team activity metrics & velocity charts',
      'Automated milestone notifications and review pings',
    ],
    tags: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://kottrakangea.builware.app/',
    githubUrl: 'https://github.com/earsokchan',
    image: kottraKangeaPoster,
    metrics: '3x Sprint Velocity',
    badge: 'PRODUCTIVITY SAAS',
  },
  {
    id: 'dl-system',
    number: '09',
    title: 'DL-System Ice Warehouse',
    category: 'Warehouse & Supply Chain',
    year: '2023',
    tagline: 'Warehouse system for tracking ice production, deliveries, and stock.',
    description:
      'A Laravel and MySQL management system for an ice warehouse—tracking daily production, delivery routes, customer credit balances, and inventory stock.',
    highlights: [
      'Daily production batch logging & route delivery sheets',
      'Customer credit ledger & balance settlement tracker',
      'Comprehensive warehouse inventory ledger & reconciliation',
    ],
    tags: ['Laravel', 'MySQL', 'Bootstrap', 'Chart.js', 'PHP'],
    image: dlSystemPoster,
    githubUrl: 'https://github.com/earsokchan',
    metrics: '10k+ Daily Units Logged',
    badge: 'SUPPLY CHAIN',
  },
  {
    id: 'little-cafe',
    number: '10',
    title: 'The Little Cafe',
    category: 'Digital Cafe Menu & POS',
    year: '2023',
    tagline: 'Mobile-friendly digital cafe menu with QR table ordering.',
    description:
      'A clean, mobile-first digital menu where customers can scan a table QR code, browse drinks and food quickly by category, and place orders easily.',
    highlights: [
      'Touch-optimized digital menu experience with sub-second search',
      'Instant category filter & responsive item customization',
      'Self-service table QR code ordering workflow',
    ],
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://thelittlecafe.vercel.app/',
    githubUrl: 'https://github.com/earsokchan',
    image: theLittleCafePoster,
    metrics: '35% Faster Ordering',
    badge: 'HOSPITALITY APP',
  },
  {
    id: 'developer-portfolio',
    number: '11',
    title: 'Developer Portfolio',
    category: 'Free Open Source Portfolio',
    year: '2026',
    tagline: 'My open-source developer portfolio built with React, Vite, and Motion.',
    description:
      'The open-source code behind this portfolio site. Built with React, TypeScript, Tailwind CSS, and Framer Motion to showcase my real projects, skills, and experience.',
    highlights: [
      'Bold editorial aesthetic with cream, red, and ink color blocks',
      'Lenis smooth scroll + Framer Motion velocity-tilt cursor previews',
      '100% responsive, zero emojis, semantic HTML & accessible colors',
    ],
    tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'Vite'],
    liveUrl: 'https://earsokchan.vercel.app/',
    githubUrl: 'https://github.com/earsokchan/Portfolio',
    image: portfolioPoster,
    metrics: '100% Open Source',
    badge: 'OPEN SOURCE',
  },
];
