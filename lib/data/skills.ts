export interface SkillItem {
  name: string;
  category: 'Development' | 'Design' | 'Tools & Infrastructure' | 'Core Competencies';
  proficiency: number; // percentage for visual meter
  level: 'Expert' | 'Advanced' | 'Proficient';
  iconType?: string;
  description: string;
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  badge: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategoriesData: SkillCategoryGroup[] = [
  {
    id: 'development',
    title: 'Software & Web Development',
    badge: 'Code Architecture',
    description: 'Writing scalable, maintainable, and type-safe systems that prioritize runtime performance and clean abstractions.',
    skills: [
      { name: 'TypeScript', category: 'Development', proficiency: 95, level: 'Expert', description: 'Strict typing, generic abstractions, modern ES2024+' },
      { name: 'JavaScript (ES6+)', category: 'Development', proficiency: 98, level: 'Expert', description: 'Async patterns, event loops, DOM performance' },
      { name: 'React & React 19', category: 'Development', proficiency: 95, level: 'Expert', description: 'Server components, hooks, concurrent rendering, state machines' },
      { name: 'Next.js (App Router)', category: 'Development', proficiency: 94, level: 'Expert', description: 'SSR, SSG, Edge functions, Route Handlers, SEO optimization' },
      { name: 'Node.js & Express', category: 'Development', proficiency: 90, level: 'Advanced', description: 'REST APIs, middleware security, microservices, auth flows' },
      { name: 'HTML5 & Modern CSS', category: 'Development', proficiency: 98, level: 'Expert', description: 'Semantic structure, CSS variables, container queries, a11y' },
      { name: 'Tailwind CSS', category: 'Development', proficiency: 96, level: 'Expert', description: 'Design token mapping, responsive layouts, micro-animations' },
      { name: 'Databases (PostgreSQL, SQLite, Redis)', category: 'Development', proficiency: 86, level: 'Advanced', description: 'Schema normalization, indexing, query optimization' },
      { name: 'REST & GraphQL APIs', category: 'Development', proficiency: 92, level: 'Expert', description: 'Contract-first design, OpenAPI, rate limiting, error schemas' },
    ],
  },
  {
    id: 'design',
    title: 'UI/UX & Graphic Design',
    badge: 'Visual Craft',
    description: 'Sculpting high-precision interfaces, visual languages, and brand identities with obsessive attention to spatial geometry and typography.',
    skills: [
      { name: 'UI / UX Architecture', category: 'Design', proficiency: 94, level: 'Expert', description: 'User flows, information hierarchy, spatial density, human factors' },
      { name: 'Graphic Design & Vector Art', category: 'Design', proficiency: 92, level: 'Expert', description: 'Visual composition, marketing collaterals, iconography' },
      { name: 'Brand Identity Systems', category: 'Design', proficiency: 90, level: 'Advanced', description: 'Logomark creation, typography scales, brand guideline manuals' },
      { name: 'Interactive Prototyping', category: 'Design', proficiency: 92, level: 'Advanced', description: 'Figma interactive components, high-fidelity user testing' },
      { name: 'Design Systems & Tokens', category: 'Design', proficiency: 93, level: 'Expert', description: '8px spatial grid, multi-mode themes, synchronized code tokens' },
      { name: 'Motion Design (Framer Motion)', category: 'Design', proficiency: 88, level: 'Advanced', description: 'Physics springs, layout transitions, exit/enter orchestrations' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools, Cloud & DevOps',
    badge: 'Ecosystem',
    description: 'Leveraging industry-standard developer toolchains to automate builds, ensure version integrity, and deploy resilient applications.',
    skills: [
      { name: 'Git & GitHub', category: 'Tools & Infrastructure', proficiency: 94, level: 'Expert', description: 'Branching strategies, code reviews, rebasing, merge workflows' },
      { name: 'Figma', category: 'Tools & Infrastructure', proficiency: 96, level: 'Expert', description: 'Auto-layout, variant properties, variable tokens, Dev Mode' },
      { name: 'Adobe Creative Cloud', category: 'Tools & Infrastructure', proficiency: 90, level: 'Advanced', description: 'Illustrator, Photoshop, digital asset production' },
      { name: 'Supabase & BaaS', category: 'Tools & Infrastructure', proficiency: 88, level: 'Advanced', description: 'Row-level security, auth triggers, real-time channels' },
      { name: 'Docker & Containerization', category: 'Tools & Infrastructure', proficiency: 82, level: 'Proficient', description: 'Multi-stage builds, isolated dev environments, deployment' },
      { name: 'Vercel, Cloudflare & AWS', category: 'Tools & Infrastructure', proficiency: 88, level: 'Advanced', description: 'Edge networks, DNS management, serverless deployments' },
    ],
  },
];
