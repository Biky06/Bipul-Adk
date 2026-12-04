export interface ApproachStep {
  step: string;
  name: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export const approachStepsData: ApproachStep[] = [
  {
    step: '01',
    name: 'Discover',
    tagline: 'Deconstruct the Core Objectives',
    description:
      'Deep dive into the problem space, target audience psychology, business economics, and competitive benchmarks to pinpoint the exact leverage points.',
    deliverables: ['Stakeholder alignment', 'User persona mapping', 'Technical constraints analysis'],
  },
  {
    step: '02',
    name: 'Plan',
    tagline: 'Architect System & Strategy',
    description:
      'Formulate the architectural blueprint, data schema contracts, technology stack selection, and milestone delivery roadmap before writing a single line of code.',
    deliverables: ['System architecture diagram', 'Milestone timeline', 'Database ERD specification'],
  },
  {
    step: '03',
    name: 'Design',
    tagline: 'Sculpt the Visual Language',
    description:
      'Translate structural requirements into high-fidelity UI systems, interactive Figma prototypes, motion curves, and accessible typography hierarchies.',
    deliverables: ['Design system tokens', 'High-fidelity Figma mockups', 'Interactive motion prototypes'],
  },
  {
    step: '04',
    name: 'Build',
    tagline: 'Engineer with Precision',
    description:
      'Write clean, modular, and type-safe code using modern frameworks. Implement fluid micro-interactions, responsive grids, and resilient backend pipelines.',
    deliverables: ['Production Next.js / TypeScript code', 'Modular component library', 'RESTful / GraphQL APIs'],
  },
  {
    step: '05',
    name: 'Test',
    tagline: 'Stress & Accessibility Audits',
    description:
      'Rigorously test for cross-browser visual fidelity, Core Web Vitals speed, automated end-to-end user paths, security validations, and WCAG accessibility standards.',
    deliverables: ['Cross-device QA report', 'Lighthouse 95+ verification', 'Edge-case validation'],
  },
  {
    step: '06',
    name: 'Launch',
    tagline: 'Deploy with Zero Downtime',
    description:
      'Configure production edge CDN caching, automated CI/CD pipelines, DNS records, SSL certifications, and analytics monitoring for a spotless debut.',
    deliverables: ['CI/CD pipeline configuration', 'SSL & DNS certification', 'Telemetry & error monitoring'],
  },
  {
    step: '07',
    name: 'Improve',
    tagline: 'Iterate on Real Telemetry',
    description:
      'Continuously measure real user behavior, conversion funnels, and system performance metrics to implement deliberate iterative enhancements.',
    deliverables: ['Telemetry analytics reviews', 'Performance micro-optimizations', 'Feature iteration roadmap'],
  },
];
