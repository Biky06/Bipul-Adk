'use client';

import React from 'react';
import { approachStepsData } from '@/lib/data/approach';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProcessFlow: React.FC = () => {
  return (
    <div className="relative">
      {/* Horizontal connector line on large desktop */}
      <div className="hidden xl:block absolute top-12 left-8 right-8 h-0.5 bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600 opacity-20 -z-0" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-6 relative z-10">
        {approachStepsData.map((step, idx) => {
          return (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-5 rounded-2xl bg-[#0F1218] border border-white/8 hover:border-blue-500/35 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center font-mono font-bold text-xs text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {step.step}
                  </span>
                  {idx < approachStepsData.length - 1 && (
                    <span className="text-gray-400 font-mono text-xs hidden xl:block">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-base font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                    {step.name}
                  </h4>
                  <p className="text-[11px] font-mono text-blue-400/80 -mt-0.5">
                    {step.tagline}
                  </p>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 space-y-1.5">
                {step.deliverables.map((d, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-1.5 text-[11px] text-gray-400">
                    <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{d}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
