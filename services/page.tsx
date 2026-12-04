'use client';

import React from 'react';
import Link from 'next/link';
import { servicesData } from '@/lib/data/services';
import { ArrowUpRight, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { profileData } from '@/lib/data/profile';

export default function ServicesPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
          <Layers className="w-3.5 h-3.5" />
          <span>Technical &amp; Creative Capabilities</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Comprehensive Services for<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-200">
            Ambitious Digital Products.
          </span>
        </h1>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
          From full-stack web and software engineering to meticulous UI/UX architecture and brand design systems. Available for direct technical advisory or full-squad agency delivery through {profileData.companyName}.
        </p>
      </div>

      {/* Services Grid (All 8 services in deep detail) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesData.map((service) => (
          <div
            key={service.id}
            className="p-8 rounded-3xl bg-[#0F1218] border border-white/8 hover:border-blue-500/35 transition-all duration-300 space-y-6 flex flex-col justify-between group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <span className="text-2xl font-mono font-bold text-blue-400">
                  {service.number}
                </span>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                  {service.category}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                {service.title}
              </h3>

              <p className="text-sm text-gray-300 leading-relaxed">
                {service.fullDesc}
              </p>

              {/* Deliverables */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-mono uppercase text-gray-400 tracking-wider">
                  Deliverables:
                </h4>
                <ul className="space-y-1.5">
                  {service.deliverables.map((d, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-white/8 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-[#161A24] text-gray-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center justify-between w-full p-3 rounded-xl bg-white/5 hover:bg-blue-600 hover:text-white transition-all text-xs font-semibold text-gray-300"
              >
                <span>Engage on {service.title}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* WebCraft Studios Agency Retainer Callout */}
      <div className="p-8 sm:p-12 rounded-3xl bg-[#10141D] border border-blue-500/25 relative overflow-hidden space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Enterprise Agency Partnership</span>
          </div>
          <span className="text-xs font-mono text-gray-400">WebCraft Studios Pvt. Ltd.</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Need a dedicated multidisciplinary engineering squad?
        </h3>
        <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed">
          Through WebCraft Studios, we assemble dedicated development squads to take enterprise web platforms, custom ERP software, mobile apps, and automated systems from requirements architecture to continuous production deployment.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <Button href="/contact" variant="primary" size="md">
            Schedule Agency Consultation
          </Button>
          <a
            href={profileData.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white"
          >
            <span>Visit WebCraft Studios Portal</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
