'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Code, Palette, Briefcase, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const pillars = [
  {
    icon: Code,
    title: 'Code Craftsmanship',
    description: 'High-performance TypeScript architectures, clean abstractions, and sub-second rendering speeds.',
  },
  {
    icon: Palette,
    title: 'Design Precision',
    description: 'Bespoke UI/UX design systems, spatial harmony, typographic hierarchy, and fluid micro-interactions.',
  },
  {
    icon: Briefcase,
    title: 'Business Acumen',
    description: 'Aligning technological choices with conversion metrics, enterprise scalability, and market viability.',
  },
  {
    icon: Zap,
    title: 'Venture Leadership',
    description: 'Directing WebCraft Studios Pvt. Ltd. to engineer end-to-end digital solutions for ambitious clients.',
  },
];

export const EditorialIntro: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden bg-[#08090B]">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Headline */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider">
              <span>Core Philosophy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              I don&apos;t just build websites.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
                I build digital experiences.
              </span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
              In an era crowded with generic templates and uninspired software, I bring a rare synthesis of rigorous engineering and editorial design intuition.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>Read the complete story &amp; journey</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Column: 4 Strategic Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-[#0F1218] border border-white/8 hover:border-blue-500/30 transition-all duration-300 group hover:-translate-y-1 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white tracking-tight mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
