export interface SocialLink {
  name: string;
  url: string;
  iconName: 'github' | 'linkedin' | 'twitter' | 'mail' | 'external';
}

export interface ProfileData {
  name: string;
  eyebrow: string;
  tagline: string;
  supportingText: string;
  role: string;
  rolesList: string[];
  founderTitle: string;
  companyName: string;
  companyTagline: string;
  companyUrl: string;
  location: string;
  email: string;
  availableForHire: boolean;
  editorialQuote: string;
  editorialParagraphs: string[];
  socialLinks: SocialLink[];
  stats: { label: string; value: string; helper?: string }[];
}

export const profileData: ProfileData = {
  name: 'Bipul Adhikari',
  eyebrow: 'BIPUL ADHIKARI / DIGITAL CREATOR',
  tagline: 'Building Digital Experiences Where Code Meets Creativity.',
  supportingText:
    'Programmer, graphic designer, software developer, and founder of WebCraft Studios. Bridging technical engineering with editorial design to craft world-class software, digital products, and brand systems.',
  role: 'Programmer • Graphic Designer • Software Developer • Entrepreneur',
  rolesList: [
    'Software Development',
    'Web Systems',
    'UI/UX Design',
    'Graphic Design',
    'Brand Identity',
    'Digital Products',
    'Automation',
    'Entrepreneurship'
  ],
  founderTitle: 'Founder & CEO',
  companyName: 'WebCraft Studios Pvt. Ltd.',
  companyTagline: 'We Craft Ideas Into Reality.',
  companyUrl: 'https://webcraftstudios.com',
  location: 'Kathmandu, Nepal (Available Worldwide)',
  email: 'contact@adhikaribipul.com.np',
  availableForHire: true,
  editorialQuote: "I don't just build websites. I build digital experiences.",
  editorialParagraphs: [
    'The modern digital landscape is saturated with generic templates and disconnected interfaces. True impact happens when clean code, deliberate design, and product intuition operate in complete harmony.',
    'As both an engineer and a designer, I eliminate the friction between concept and execution. Every interaction is engineered for speed, every layout is composed with editorial precision, and every product is built with business scalability at its core.',
    'Through WebCraft Studios Pvt. Ltd. and independent software ventures, I partner with forward-thinking teams to transform ambitious concepts into enduring digital realities.'
  ],
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/bipuladhikari', iconName: 'github' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/bipuladhikari', iconName: 'linkedin' },
    { name: 'Twitter / X', url: 'https://x.com/bipuladhikari', iconName: 'twitter' },
    { name: 'WebCraft Studios', url: 'https://webcraftstudios.com', iconName: 'external' },
    { name: 'Email', url: 'mailto:contact@adhikaribipul.com.np', iconName: 'mail' },
  ],
  stats: [
    { value: '5+', label: 'Years of Engineering', helper: 'Code & Visual Systems' },
    { value: '40+', label: 'Projects Engineered', helper: 'Web, SaaS & Brand' },
    { value: '100%', label: 'Commitment to Quality', helper: 'Performance & Architecture' },
    { value: 'CEO', label: 'WebCraft Studios', helper: 'Pvt. Ltd. Leadership' },
  ],
};
