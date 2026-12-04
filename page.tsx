'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Code2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { profileData } from '@/lib/data/profile';
import { projectsData } from '@/lib/data/projects';
import { Button } from '@/components/ui/Button';
import { HeroInteractive } from '@/components/sections/HeroInteractive';
import { Marquee } from '@/components/sections/Marquee';
import { EditorialIntro } from '@/components/sections/EditorialIntro';
import { WebCraftShowcase } from '@/components/sections/WebCraftShowcase';
import { ServicesHoverList } from '@/components/sections/ServicesHoverList';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { AIChatWidget } from '@/components/ui/AIChatWidget';

export default function HomePage() {
  const [chatOpen, setChatOpen] = useState(false);
  const featuredProjects = projectsData.filter((p) => p.featured);
  const largeProject = featuredProjects[0] || projectsData[0];
  const supportingProjects = featuredProjects.slice(1, 3);

  return (
    <div className="flex flex-col gap-0 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-8 pb-20 px-4 sm:px-6 lg:px-8 bg-grid-pattern overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="hero-glow absolute inset-0 pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6 sm:space-y-8"
            >
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono tracking-wider">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span>{profileData.eyebrow}</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] font-display">
                Building Digital Experiences{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-200">
                  Where Code Meets Creativity.
                </span>
              </h1>

              {/* Supporting Description */}
              <p className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
                Programmer, graphic designer, and entrepreneur. As the founder &amp; CEO of{' '}
                <strong className="text-white font-medium">WebCraft Studios Pvt. Ltd.</strong>, I build high-performance software systems, intuitive UI/UX design architectures, and enduring brand identities.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  href="/projects"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  View My Work
                </Button>

                <Button
                  href="/contact"
                  variant="secondary"
                  size="lg"
                  icon={<ArrowUpRight className="w-4 h-4" />}
                >
                  Let&apos;s Connect
                </Button>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/8">
                {profileData.stats.map((stat, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <span className="text-xl sm:text-2xl font-bold font-mono text-white">
                      {stat.value}
                    </span>
                    <p className="text-xs text-gray-400 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Interactive Code Workspace */}
            <div className="lg:col-span-6">
              <HeroInteractive />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INFINITE SKILLS MARQUEE */}
      <Marquee />

      {/* 3. EDITORIAL INTRODUCTION */}
      <EditorialIntro />

      {/* 4. SELECTED WORK SECTION */}
      <section id="work" className="py-24 sm:py-32 relative bg-[#08090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-4 border-b border-white/8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
                <Code2 className="w-3.5 h-3.5" />
                <span>Selected Portfolio Work</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Featured Engineering &amp; Design.
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Varied Showcase Layout */}
          <div className="space-y-8">
            {/* 1. Large Flagship Project */}
            <ProjectCard project={largeProject} layout="featured-large" />

            {/* 2. Supporting Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {supportingProjects.map((proj) => (
                <ProjectCard key={proj.id} project={proj} layout="horizontal" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WEBCRAFT STUDIOS SECTION */}
      <WebCraftShowcase />

      {/* 6. INTERACTIVE SERVICES HOVER LIST */}
      <ServicesHoverList />

      {/* 7. HIGH IMPACT CLOSING CTA */}
      <section className="py-24 sm:py-32 relative bg-gradient-to-b from-[#08090B] via-[#0D1017] to-[#08090B] border-t border-white/8 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open for Strategic Partnerships &amp; Ventures</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Have an ambitious idea?<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
              Let&apos;s build something exceptional.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            From modern web applications and scalable software systems to bespoke design systems and enterprise agency engagements with WebCraft Studios.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              Start a Conversation
            </Button>
            <Button
              href="/about"
              variant="secondary"
              size="lg"
            >
              Discover the Journey
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
