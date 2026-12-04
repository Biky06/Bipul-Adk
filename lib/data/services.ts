export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  techStack: string[];
  highlightColor: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Web Development',
    category: 'Engineering',
    shortDesc: 'Bespoke web applications built with Next.js, sub-second latency, and uncompromising code standards.',
    fullDesc:
      'Architecting modern, accessible, and ultra-fast web platforms using Next.js App Router, TypeScript, and modern CSS. Every web application is engineered for search engine visibility, fluid transitions, and seamless responsiveness across every screen resolution.',
    deliverables: [
      'Production Next.js & React Applications',
      'Headless CMS Integrations (Sanity, Strapi, Contentful)',
      'Sub-second Core Web Vitals Optimization',
      'Secure REST & GraphQL Data Pipelines',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'Node.js', 'PostgreSQL'],
    highlightColor: '#3B82F6',
  },
  {
    id: 'software-dev',
    number: '02',
    title: 'Software Development',
    category: 'Engineering',
    shortDesc: 'Robust backend systems, modular microservices, desktop utilities, and custom business engines.',
    fullDesc:
      'Translating complex business requirements into dependable software architectures. Creating scalable API backends, distributed workers, secure authentication mechanisms, and resilient data processing pipelines.',
    deliverables: [
      'Custom Internal Business Systems',
      'High-throughput RESTful APIs',
      'Database Schema Architecture & Indexing',
      'Containerized Deployments (Docker)',
    ],
    techStack: ['Node.js', 'Express', 'Go', 'Docker', 'Redis', 'PostgreSQL'],
    highlightColor: '#60A5FA',
  },
  {
    id: 'ui-ux',
    number: '03',
    title: 'UI/UX Design',
    category: 'Design',
    shortDesc: 'Intuitive, aesthetically elevated digital interfaces rooted in cognitive psychology and design systems.',
    fullDesc:
      'Designing digital interfaces that look luxurious while remaining effortless to navigate. Developing systematic design tokens, high-fidelity interactive Figma prototypes, and complete component libraries mapped directly to production code.',
    deliverables: [
      'Figma Design Systems & Variable Tokens',
      'Interactive Micro-Animation Prototypes',
      'User Journey Mapping & Information Architecture',
      'WCAG AAA Accessibility Auditing',
    ],
    techStack: ['Figma', 'Design Systems', 'Framer', 'Spatial Grids', 'Prototyping'],
    highlightColor: '#38BDF8',
  },
  {
    id: 'mobile-apps',
    number: '04',
    title: 'Mobile Applications',
    category: 'Engineering',
    shortDesc: 'Fluid cross-platform mobile experiences that feel truly native, responsive, and tactile.',
    fullDesc:
      'Building performant iOS and Android applications with offline-first synchronization, natural haptic responses, and tight device hardware integration.',
    deliverables: [
      'Cross-Platform iOS & Android Apps',
      'App Store & Play Store Submissions',
      'Push Notifications & Local Storage Sync',
      'Mobile-Optimized State Caching',
    ],
    techStack: ['React Native', 'Flutter', 'TypeScript', 'Firebase', 'SQLite'],
    highlightColor: '#818CF8',
  },
  {
    id: 'branding-graphic',
    number: '05',
    title: 'Branding & Graphic Design',
    category: 'Creative',
    shortDesc: 'Distinctive visual identities, bespoke logotypes, typography systems, and marketing collateral.',
    fullDesc:
      'Crafting memorable brand identities that differentiate technology products. Designing vector logos, comprehensive brand manuals, packaging, editorial graphics, and social brand design systems.',
    deliverables: [
      'Comprehensive Brand Guidelines (PDF & Digital)',
      'Vector Logotypes & Monograms',
      'Product Presentation & Investor Decks',
      'Digital Stationery & Social Asset Toolkits',
    ],
    techStack: ['Adobe Illustrator', 'Photoshop', 'Typography Systems', 'Figma'],
    highlightColor: '#A78BFA',
  },
  {
    id: 'automation',
    number: '06',
    title: 'Automation & Workflows',
    category: 'Efficiency',
    shortDesc: 'Eliminating repetitive operations with intelligent scripts, webhook bridges, and custom pipelines.',
    fullDesc:
      'Streamlining enterprise workflows by connecting APIs, triggering automatic reports, synchronizing disparate databases, and orchestrating serverless background workers.',
    deliverables: [
      'Custom Webhook & API Middleware',
      'Automated Invoicing & Payment Handlers',
      'Scheduled Data Extraction & Sync',
      'Automated Notification Bots & Alerts',
    ],
    techStack: ['Node.js', 'Python', 'Zapier/Make APIs', 'Webhooks', 'Cron'],
    highlightColor: '#34D399',
  },
  {
    id: 'saas-products',
    number: '07',
    title: 'SaaS Products & MVPs',
    category: 'Entrepreneurship',
    shortDesc: 'Rapid concept-to-launch execution for digital founders seeking production-grade MVPs.',
    fullDesc:
      'Combining full-stack software development with entrepreneurial product thinking to guide founders from napkin sketch to launched, revenue-collecting digital product in rapid sprint cycles.',
    deliverables: [
      'Turnkey SaaS Architecture & Auth',
      'Stripe / Payment Gateway Integration',
      'Usage Quotas & Role-Based Access Control',
      'Self-Service Customer Portals',
    ],
    techStack: ['Next.js', 'Supabase', 'Stripe', 'Tailwind', 'Vercel'],
    highlightColor: '#F59E0B',
  },
  {
    id: 'digital-solutions',
    number: '08',
    title: 'Digital Solutions & Consulting',
    category: 'Strategy',
    shortDesc: 'Comprehensive technical strategy, code audits, SEO architecture, and WebCraft Studios backing.',
    fullDesc:
      'Providing strategic technical direction, performing architecture and security code audits, and deploying dedicated engineering squads through WebCraft Studios Pvt. Ltd.',
    deliverables: [
      'Full Architecture & Security Audits',
      'Technical Feasibility & Cost Modeling',
      'Core Web Vitals Remediation',
      'WebCraft Studios Agency Retainers',
    ],
    techStack: ['Technical Strategy', 'Code Audits', 'SEO Architecture', 'Consulting'],
    highlightColor: '#3B82F6',
  },
];

export const webCraftServices = [
  'Web Development',
  'Mobile App Development',
  'UI/UX Design',
  'Cloud Solutions',
  'Digital Marketing',
  'SEO & Performance',
  'Custom Software',
  'Automation',
  'SaaS',
  'AI Automation',
  'Cybersecurity',
];
