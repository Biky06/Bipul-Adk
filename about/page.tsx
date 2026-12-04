'use client';

import React from 'react';
import { Sparkles, Terminal, Compass, Award, ArrowUpRight } from 'lucide-react';
import { profileData } from '@/lib/data/profile';
import { timelineData } from '@/lib/data/timeline';
import { ProcessFlow } from '@/components/ui/ProcessFlow';
import { SkillCategory } from '@/components/ui/SkillCategory';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 space-y-24 sm:space-y-32">
      {/* 1. HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile &amp; Professional Narrative</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            More Than Code.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-200">
              More Than Design.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-gray-300 leading-relaxed">
            I am a Programmer, Graphic Designer, Software Developer, and the Founder &amp; CEO of <span className="text-white font-semibold">WebCraft Studios Pvt. Ltd.</span> My work lives where rigorous systems engineering intersects with intentional, editorial-grade visual design.
          </p>
        </div>
      </section>

      {/* 2. WHO I AM & PHILOSOPHY */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
              Identity &amp; Positioning
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              The Convergence of Engineering &amp; Aesthetic
            </h2>
            <div className="p-4 rounded-xl bg-[#111318] border border-white/8 space-y-2">
              <span className="text-xs font-mono text-gray-400">Positioning</span>
              <p className="text-sm font-semibold text-white">
                {profileData.role}
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-blue-400 font-mono">
                <Terminal className="w-3.5 h-3.5" />
                <span>Founder: WebCraft Studios Pvt. Ltd.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed">
            {profileData.editorialParagraphs.map((para, idx) => (
              <p key={idx} className="border-l-2 border-white/10 pl-6 py-1">
                {para}
              </p>
            ))}
            <div className="pt-4">
              <blockquote className="p-6 rounded-2xl bg-[#0F1218] border border-blue-500/20 text-white font-mono text-base italic">
                &ldquo;{profileData.editorialQuote}&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISUAL 7-STEP METHODOLOGY (MY APPROACH) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Process &amp; Execution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            My Approach
          </h2>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
            From initial ambiguity to dependable software and enduring visual brand systems:
          </p>
        </div>

        <ProcessFlow />
      </section>

      {/* 4. INTERACTIVE SKILLS SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Toolchain</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Core Competencies &amp; Technologies
          </h2>
          <p className="text-sm text-gray-400">
            A verified breakdown of technical engineering stacks, design tooling, and system infrastructure.
          </p>
        </div>

        <SkillCategory />
      </section>

      {/* 5. MY JOURNEY TIMELINE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="space-y-4 max-w-2xl">
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
            Milestones &amp; Evolution
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            My Journey
          </h2>
          <p className="text-sm text-gray-400">
            The chronological path of self-directed technical mastery, client delivery, and founding WebCraft Studios Pvt. Ltd.
          </p>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-white/10 before:hidden sm:before:block">
          {timelineData.map((item, idx) => (
            <div
              key={idx}
              className="relative flex flex-col sm:flex-row items-start gap-6 sm:pl-12 group"
            >
              {/* Dot indicator */}
              <div className="hidden sm:flex absolute left-2 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#08090B] border-2 border-blue-500 items-center justify-center group-hover:scale-125 transition-transform">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              </div>

              {/* Milestone card */}
              <div className="w-full p-6 sm:p-8 rounded-2xl bg-[#0F1218] border border-white/8 hover:border-blue-500/30 transition-all space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/8 pb-4">
                  <div>
                    <span className="text-xs font-mono text-blue-400 uppercase tracking-wider">
                      {item.organization}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {item.role}
                    </h3>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 w-fit">
                    {item.year}
                  </span>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed">
                  {item.description}
                </p>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase text-gray-400 tracking-wider">
                    Key Outcomes:
                  </h4>
                  <ul className="space-y-1.5">
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="text-xs text-gray-400 flex items-start gap-2">
                        <span className="text-blue-400 mt-0.5">✦</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.technologies && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                    {item.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#161922] text-gray-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-900/20 via-[#10141D] to-indigo-950/20 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Ready to collaborate on something exceptional?
            </h3>
            <p className="text-sm text-gray-400 max-w-xl">
              Let&apos;s discuss your software development needs, UI/UX systems, or explore an agency partnership through WebCraft Studios.
            </p>
          </div>
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            icon={<ArrowUpRight className="w-4 h-4" />}
          >
            Start a Conversation
          </Button>
        </div>
      </section>
    </div>
  );
}
