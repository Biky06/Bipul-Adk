export type ProjectCategory =
  | 'All'
  | 'Software Development'
  | 'Web Development'
  | 'UI/UX'
  | 'Digital Product'
  | 'Brand Identity';

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  role: string;
  year: string;
  featured: boolean;
  layoutType: 'featured-large' | 'horizontal' | 'editorial' | 'compact';
  metrics?: string;
  liveUrl?: string;
  githubUrl?: string;
  deliverables?: string[];
  accentColor?: string;
}

export const projectsData: Project[] = [
  {
    id: 'proj-1',
    title: 'WebCraft Studio Platform & Client Portal',
    slug: 'webcraft-studio-platform',
    category: 'Software Development',
    shortDescription: 'Enterprise digital agency portal & automated client delivery system engineered for WebCraft Studios Pvt. Ltd.',
    fullDescription: 'Architected and engineered a comprehensive multi-tenant client onboarding, project milestone tracking, and automated design handoff system for WebCraft Studios. Features real-time task sync, automated invoice generation, and high-security file delivery.',
    technologies: ['Next.js 15', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    role: 'Founder, Lead Architect & Full-Stack Developer',
    year: '2024 - Present',
    featured: true,
    layoutType: 'featured-large',
    metrics: 'Reduced client onboarding cycle by 65%',
    liveUrl: 'https://webcraftstudios.com',
    githubUrl: 'https://github.com/bipuladhikari',
    deliverables: ['Client Onboarding Flow', 'Real-time Project Kanban', 'Secure Invoicing Engine', 'Automated Handoffs'],
    accentColor: '#3B82F6',
  },
  {
    id: 'proj-2',
    title: 'Aura UI: Precision Design System',
    slug: 'aura-design-system',
    category: 'UI/UX',
    shortDescription: 'Modern, high-contrast, accessible UI component kit engineered for sleek data-dense dashboards.',
    fullDescription: 'Created a component system based on strict 8px spatial grid, WCAG AAA color contrast ratios, micro-animations with Framer Motion, and comprehensive Figma variable tokens mapped directly to Tailwind utility classes.',
    technologies: ['React', 'TypeScript', 'Framer Motion', 'Figma Tokens', 'Storybook', 'Tailwind CSS'],
    role: 'Lead UI/UX Designer & Frontend Engineer',
    year: '2024',
    featured: true,
    layoutType: 'horizontal',
    metrics: 'Over 40+ production components with 99.8% test coverage',
    liveUrl: '#',
    githubUrl: 'https://github.com/bipuladhikari',
    deliverables: ['Accessible Primitives', 'Motion Language Guidelines', 'Figma Token Sync', 'Interactive Docs'],
    accentColor: '#60A5FA',
  },
  {
    id: 'proj-3',
    title: 'PulseEngine Telemetry & Analytics Core',
    slug: 'pulseengine-analytics',
    category: 'Digital Product',
    shortDescription: 'High-throughput real-time web telemetry and performance monitoring engine with privacy-first tracking.',
    fullDescription: 'Built a lightweight, edge-compatible event collection service capable of processing telemetry pings with sub-10ms response times, paired with an interactive Canvas-based data visualization suite.',
    technologies: ['Node.js', 'Go', 'TypeScript', 'Redis', 'Next.js', 'Chart.js'],
    role: 'Systems Developer & Product Lead',
    year: '2023 - 2024',
    featured: true,
    layoutType: 'editorial',
    metrics: 'Capable of handling 50k+ requests/minute on minimal server footprint',
    liveUrl: '#',
    githubUrl: 'https://github.com/bipuladhikari',
    deliverables: ['Edge Telemetry Collector', 'Real-time Dashboard UI', 'Privacy-Safe Aggregations', 'Webhook Alerting'],
    accentColor: '#38BDF8',
  },
  {
    id: 'proj-4',
    title: 'Apex Commerce Cloud',
    slug: 'apex-commerce-cloud',
    category: 'Web Development',
    shortDescription: 'Ultra-fast headless commerce storefront with sub-second page transitions and localized currency checkout.',
    fullDescription: 'Engineered a headless storefront connecting to modern microservices, providing real-time stock sync, instantaneous search with algorithmic debounce, and seamless mobile-first checkout flows.',
    technologies: ['Next.js', 'Tailwind CSS', 'Stripe API', 'GraphQL', 'Vercel Edge'],
    role: 'Senior Frontend Developer',
    year: '2023',
    featured: true,
    layoutType: 'horizontal',
    metrics: 'Achieved 99 Lighthouse performance score and 0.4s LCP',
    liveUrl: '#',
    githubUrl: 'https://github.com/bipuladhikari',
    deliverables: ['Headless Storefront', 'Cart State Engine', 'Dynamic Localized Checkout', 'Global Edge CDN Config'],
    accentColor: '#818CF8',
  },
  {
    id: 'proj-5',
    title: 'Lumina Brand & Identity Suite',
    slug: 'lumina-brand-suite',
    category: 'Brand Identity',
    shortDescription: 'Complete graphic design and visual identity system for next-gen fintech product venture.',
    fullDescription: 'Crafted the entire visual language, typography scales, 3D vector assets, digital stationery, and brand guidelines for Lumina. Combined editorial precision with futuristic tech aesthetics.',
    technologies: ['Adobe Illustrator', 'Figma', 'Photoshop', 'Typography Engineering'],
    role: 'Creative Director & Graphic Designer',
    year: '2023',
    featured: false,
    layoutType: 'compact',
    metrics: 'Comprehensive 68-page brand guideline manual delivered',
    liveUrl: '#',
    deliverables: ['Core Logomark & Monogram', 'Editorial Typography Matrix', 'Color Harmonization Tokens', 'Investor Deck Visuals'],
    accentColor: '#A78BFA',
  },
  {
    id: 'proj-6',
    title: 'Nova Workflow Automation Engine',
    slug: 'nova-workflow-automation',
    category: 'Software Development',
    shortDescription: 'Low-latency asynchronous background worker orchestrator for recurring business processes and data sync.',
    fullDescription: 'Designed an asynchronous task execution server with dynamic retry backoffs, distributed mutex locking, and an intuitive monitoring interface for tracking multi-step automated jobs.',
    technologies: ['TypeScript', 'Express', 'Redis BullMQ', 'Docker', 'PostgreSQL'],
    role: 'Backend Systems Engineer',
    year: '2024',
    featured: false,
    layoutType: 'compact',
    metrics: 'Processed over 250,000 background jobs with 99.99% uptime',
    liveUrl: '#',
    githubUrl: 'https://github.com/bipuladhikari',
    deliverables: ['Worker Cluster Architecture', 'Job Retry Pipeline', 'Telemetry Dashboard', 'REST Dispatcher API'],
    accentColor: '#34D399',
  },
];
