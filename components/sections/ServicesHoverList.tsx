'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { servicesData, ServiceItem } from '@/lib/data/services';
import { motion, AnimatePresence } from 'framer-motion';

export const ServicesHoverList: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(servicesData[0].id);

  const activeService = servicesData.find((s) => s.id === activeId) || servicesData[0];

  return (
    <section className="py-24 sm:py-32 relative bg-[#08090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
              <span>Expertise &amp; Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Tailored services for ambitious products.
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-md">
            Hover over any discipline to examine the scope of engineering, design systems, and deliverable frameworks.
          </p>
        </div>

        {/* Interactive Master-Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive 01-08 Service List */}
          <div className="lg:col-span-7 space-y-2">
            {servicesData.map((service) => {
              const isSelected = activeId === service.id;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  className={`group cursor-pointer rounded-2xl p-5 sm:p-6 transition-all duration-300 border ${
                    isSelected
                      ? 'bg-[#12151D] border-blue-500/40 shadow-xl'
                      : 'bg-[#0D0F14] border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-sm sm:text-base transition-colors ${
                          isSelected
                            ? 'text-blue-400 font-bold'
                            : 'text-gray-400 group-hover:text-gray-300'
                        }`}
                      >
                        {service.number}
                      </span>
                      <h3
                        className={`text-lg sm:text-xl font-semibold tracking-tight transition-colors ${
                          isSelected
                            ? 'text-white'
                            : 'text-gray-300 group-hover:text-white'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline text-xs font-mono text-gray-400">
                        {service.category}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-blue-600 text-white translate-x-1 -translate-y-1'
                            : 'bg-white/5 text-gray-400 group-hover:bg-white/10 group-hover:text-white'
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Inline expansion on mobile */}
                  {isSelected && (
                    <div className="lg:hidden mt-4 pt-4 border-t border-white/10 space-y-3">
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        {service.shortDesc}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {service.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-gray-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Live Context Preview Drawer (Desktop Sticky) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="p-8 rounded-3xl bg-[#11141D] border border-white/10 shadow-2xl relative overflow-hidden space-y-6"
              >
                {/* Glow accent */}
                <div
                  className="absolute top-0 right-0 w-64 h-64 blur-3xl opacity-20 pointer-events-none"
                  style={{ backgroundColor: activeService.highlightColor }}
                />

                <div className="flex items-center justify-between border-b border-white/8 pb-4">
                  <span className="font-mono text-xs font-semibold text-blue-400">
                    SERVICE SPECIFICATION
                  </span>
                  <span className="text-2xl font-mono font-bold text-gray-400">
                    {activeService.number}
                  </span>
                </div>

                <div className="space-y-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {activeService.category}
                  </span>
                  <h4 className="text-2xl font-bold text-white tracking-tight">
                    {activeService.title}
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {activeService.fullDesc}
                  </p>
                </div>

                {/* Key Deliverables */}
                <div className="space-y-3 pt-2">
                  <h5 className="text-xs font-mono uppercase text-gray-400 tracking-wider">
                    Core Deliverables:
                  </h5>
                  <ul className="space-y-2">
                    {activeService.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="space-y-2 pt-2 border-t border-white/8">
                  <h5 className="text-xs font-mono uppercase text-gray-400 tracking-wider">
                    Primary Stack:
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {activeService.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded text-xs font-mono bg-[#181D2A] text-gray-300 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-600/25 transition-all"
                  >
                    <span>Inquire About {activeService.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
