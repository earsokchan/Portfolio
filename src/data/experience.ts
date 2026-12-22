// ==============================================================================
// EXPERIENCE & CAREER ARCHIVE
// Two or more large editorial cards that turn red and lift on hover.
// ==============================================================================

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  type: string; // e.g. "Full-time", "Contract"
  summary: string;
  achievements: string[];
  skills: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tsd-co-ltd',
    period: 'JAN 2026 — PRESENT',
    role: 'Junior Web Developer',
    company: 'Technology Solution Development TSD Co., Ltd.',
    companyUrl: 'https://tsd.com.kh/',
    location: 'Phnom Penh, Cambodia · On-site',
    type: 'Full-Time · Previously Intern',
    summary:
      'Started as a Web Development Intern (Jan 2026 – Mar 2026) and transitioned to full-time Junior Web Developer (Mar 2026 – Present), building web applications, e-commerce platforms, and POS systems.',
    achievements: [
      'Developed and maintained web applications and client web projects using PHP, Laravel, MySQL, and modern frontend tools.',
      'Built features for Point of Sale (POS) systems and e-commerce platforms tailored for real daily business operations.',
      'Integrated payment gateways and APIs to support smooth, reliable online checkout flows.',
      'Progressed from a 3-month internship to a full-time Junior Web Developer role.',
    ],
    skills: ['Laravel', 'PHP', 'MySQL', 'POS Systems', 'E-Commerce', 'Payment Gateways'],
  },
  {
    id: 'targetstore',
    period: 'JAN 2025 — OCT 2026',
    role: 'Web Developer',
    company: 'Targetstore',
    location: 'Phnom Penh, Cambodia · Remote',
    type: 'Freelance · 1 yr 10 mos',
    summary:
      'Worked remotely as a freelance Web Developer building responsive web interfaces, connecting backend APIs, and integrating local digital payments.',
    achievements: [
      'Built and maintained responsive web pages and features for the Targetstore online platform.',
      'Connected and worked with REST APIs to sync product, order, and customer data.',
      'Integrated KHQR and payment gateways for fast, convenient customer checkouts.',
      'Collaborated remotely to deliver updates and fixes reliably on schedule.',
    ],
    skills: ['Web Development', 'REST APIs', 'KHQR', 'Payment Gateways', 'React.js', 'Next.js'],
  },
  {
    id: 'gss-cambodia',
    period: 'FEB 2022 — AUG 2024',
    role: 'Security Guard',
    company: 'GSS Cambodia',
    location: 'Phnom Penh, Cambodia · On-site',
    type: 'Full-Time · 2 yrs 7 mos',
    summary:
      'Maintained safety, discipline, and reliable daily operations on-site in Phnom Penh before transitioning into full-time software development.',
    achievements: [
      'Built strong reliability, punctuality, and calm problem-solving under responsibility.',
      'Monitored site security and coordinated clearly with team members and visitors.',
    ],
    skills: ['Discipline', 'Reliability', 'Communication', 'Teamwork'],
  },
  {
    id: 'rupp-degree',
    period: '2020 — 2024',
    role: 'B.S. in Computer Science',
    company: 'Royal University of Phnom Penh (RUPP)',
    companyUrl: 'http://www.rupp.edu.kh/',
    location: 'Phnom Penh, Cambodia',
    type: 'Education',
    summary:
      'Studied computer science fundamentals, web development, databases, and software engineering at the Royal University of Phnom Penh.',
    achievements: [
      'Built a strong foundation in programming, database design, and web application development.',
    ],
    skills: ['Data Structures', 'Algorithms', 'Database Design', 'Software Engineering'],
  },
];

