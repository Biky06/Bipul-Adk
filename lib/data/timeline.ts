export interface TimelineMilestone {
  year: string;
  period: string;
  role: string;
  organization: string;
  category: 'Foundation' | 'Freelance' | 'Leadership' | 'Venture' | 'Current';
  description: string;
  highlights: string[];
  technologies?: string[];
}

export const timelineData: TimelineMilestone[] = [
  {
    year: '2024 - Present',
    period: 'Ongoing',
    role: 'Founder & Chief Executive Officer',
    organization: 'WebCraft Studios Pvt. Ltd.',
    category: 'Venture',
    description:
      'Established WebCraft Studios as a full-cycle digital development and creative agency. Directing technical strategy, client architectures, product roadmaps, and full-stack engineering delivery for enterprise and startup clients.',
    highlights: [
      'Spearheading custom web systems, mobile applications, and AI automations',
      'Created proprietary client portal architecture and standardized rapid MVP pipelines',
      'Scaling international client partnerships and leading engineering quality control',
    ],
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Docker', 'Figma', 'System Architecture'],
  },
  {
    year: '2023 - 2024',
    period: 'Product Development',
    role: 'Full-Stack Developer & Product Designer',
    organization: 'Independent Projects & Digital Ventures',
    category: 'Leadership',
    description:
      'Engineered internal SaaS tools, open-source component initiatives, and modern telemetry applications. Focused on edge-computing paradigms and hyper-responsive user interfaces.',
    highlights: [
      'Developed Aura UI Design System and PulseEngine telemetry collection service',
      'Designed end-to-end brand identity and web experiences for tech ventures',
      'Refined 7-step digital delivery methodology to bridge design and engineering gaps',
    ],
    technologies: ['TypeScript', 'React', 'Go', 'Redis', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    year: '2021 - 2023',
    period: 'Client Engineering',
    role: 'Software Developer & Graphic Designer',
    organization: 'Freelance & Contract Work',
    category: 'Freelance',
    description:
      'Partnered directly with international founders, local companies, and creative studios to deliver bespoke websites, high-converting digital products, and brand identity packages.',
    highlights: [
      'Delivered 30+ client web projects maintaining 95+ Core Web Vitals performance benchmarks',
      'Created comprehensive brand identity manuals and vector graphic assets for emerging startups',
      'Mastered modern full-stack workflows across React, Node.js, and Cloud services',
    ],
    technologies: ['JavaScript', 'React', 'HTML5/CSS3', 'Adobe Illustrator', 'Photoshop', 'Figma'],
  },
  {
    year: '2019 - 2021',
    period: 'Foundational Journey',
    role: 'Code & Visual Design Exploration',
    organization: 'Self-Directed Engineering & Academic Foundations',
    category: 'Foundation',
    description:
      'Began deep-dive immersion into computer programming, algorithmic logic, computer systems, and digital graphic design. Cultivated the dual-discipline perspective of code craftsmanship and visual hierarchy.',
    highlights: [
      'Built early web experiments, interactive scripts, and algorithmic data structures',
      'Studied typography, grid theory, color psychology, and interface design principles',
      'Committed to the philosophy of combining Code + Design + Business',
    ],
    technologies: ['C/C++', 'Python', 'HTML/CSS', 'JavaScript', 'Vector Illustration'],
  },
];
