import { profileData } from './data/profile';

export const siteConfig = {
  name: 'Bipul Adhikari',
  title: 'Bipul Adhikari — Programmer, Designer & Entrepreneur',
  description:
    'Official portfolio of Bipul Adhikari, Founder & CEO of WebCraft Studios Pvt. Ltd. Programmer, graphic designer, and software developer building digital experiences where code meets creativity.',
  url: 'https://adhikaribipul.com.np',
  ogImage: 'https://adhikaribipul.com.np/og-image.png',
  creator: '@bipuladhikari',
  keywords: [
    'Bipul Adhikari',
    'Bipul Adhikari programmer',
    'Bipul Adhikari developer',
    'Bipul Adhikari graphic designer',
    'software developer Nepal',
    'web developer Nepal',
    'UI UX designer Nepal',
    'WebCraft Studios',
    'WebCraft Studios Nepal',
    'software development',
    'web development',
    'digital product development',
    'Next.js developer',
    'brand identity designer',
  ],
};

export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profileData.name,
    jobTitle: 'Programmer, Graphic Designer, Software Developer & Founder',
    worksFor: {
      '@type': 'Organization',
      name: profileData.companyName,
      url: profileData.companyUrl,
    },
    url: siteConfig.url,
    sameAs: profileData.socialLinks.map((s) => s.url),
    knowsAbout: profileData.rolesList,
    description: profileData.supportingText,
    alumniOf: 'Computer Science & Software Engineering',
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: profileData.companyName,
    alternateName: 'WebCraft Studios',
    url: profileData.companyUrl,
    founder: {
      '@type': 'Person',
      name: profileData.name,
    },
    slogan: profileData.companyTagline,
    description:
      'Premier digital software development and creative design agency specializing in modern web systems, SaaS products, UI/UX architecture, and brand identities.',
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      '@type': 'Person',
      name: siteConfig.name,
    },
  };
}
