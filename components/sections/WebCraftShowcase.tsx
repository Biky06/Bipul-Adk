'use client';

import React from 'react';
import { ArrowUpRight, ShieldCheck, Zap, Layers, Sparkles } from 'lucide-react';
import { profileData } from '@/lib/data/profile';
import { webCraftServices } from '@/lib/data/services';

export const WebCraftShowcase: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 relative bg-[#0B0D12] border-y border-white/8 overflow-hidden">
      {/* Background illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-[#10131A] border border-white/10 p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle watermarked grid background */}
          <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-8">
            {/* Header Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/25 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Agency &amp; Venture Spotlight</span>
              </span>
              <span className="text-xs font-mono text-gray-400">
                Founded &amp; Led by {profileData.name} (CEO)
              </span>
            </div>

            {/* Slogan & Headline */}
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                WebCraft Studios Pvt. Ltd.
              </h2>
              <p className="text-xl sm:text-2xl font-light text-blue-300 font-mono tracking-tight">
                &ldquo;{profileData.companyTagline}&rdquo;
              </p>
              <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed">
                WebCraft Studios is a premier technology and creative design studio. We partner with forward-thinking enterprises, digital startups, and ambitious founders to build high-performance software, intuitive design systems, and transformative digital experiences.
              </p>
            </div>

            {/* 3 Core Agency Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-blue-400">
                  <Zap className="w-4 h-4" />
                  <span className="text-xs font-mono font-semibold">ENGINEERING SPEED</span>
                </div>
                <p className="text-xs text-gray-400">
                  Sub-second web architectures, type-safe APIs, and zero bloat codebase deliveries.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-sky-400">
                  <Layers className="w-4 h-4" />
                  <span className="text-xs font-mono font-semibold">COHESIVE SYSTEMS</span>
                </div>
                <p className="text-xs text-gray-400">
                  Flawless synchronization between Figma design tokens and production components.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-mono font-semibold">ENTERPRISE SECURITY</span>
                </div>
                <p className="text-xs text-gray-400">
                  Strict authorization schemes, sanitization standards, and resilient infrastructure.
                </p>
              </div>
            </div>

            {/* Selected Capabilities Grid */}
            <div className="space-y-3 pt-4">
              <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                Agency Capabilities &amp; Specialized Services:
              </h4>
              <div className="flex flex-wrap gap-2">
                {webCraftServices.map((service) => (
                  <span
                    key={service}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-[#161A24] text-gray-300 border border-white/10 hover:border-blue-500/40 hover:text-white transition-colors"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            {/* Call to action */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={profileData.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-xl shadow-blue-600/30 transition-all duration-200"
              >
                <span>Explore WebCraft Studios</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-gray-300 bg-[#161A24] hover:text-white border border-white/10 hover:border-white/25 transition-all duration-200"
              >
                <span>Inquire About Agency Retainer</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
