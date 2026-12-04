'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Project } from '@/lib/data/projects';
import { GithubIcon } from '@/components/ui/Icons';

export interface ProjectCardProps {
  project: Project;
  layout?: 'featured-large' | 'horizontal' | 'editorial' | 'compact';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  layout = project.layoutType,
}) => {
  // 1. Large Featured Layout
  if (layout === 'featured-large') {
    return (
      <div className="relative group rounded-3xl bg-[#0F1218] border border-white/10 hover:border-blue-500/40 transition-all duration-500 overflow-hidden shadow-2xl p-6 sm:p-10">
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] pointer-events-none group-hover:bg-blue-600/20 transition-all duration-500" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/25">
                Featured Flagship
              </span>
              <span className="text-xs font-mono text-gray-400">
                {project.category} • {project.year}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white group-hover:text-blue-300 transition-colors">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-xl">
              {project.fullDescription}
            </p>

            {project.metrics && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{project.metrics}</span>
              </div>
            )}

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#161922] text-gray-300 border border-white/5"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-3">
              {project.liveUrl && project.liveUrl !== '#' ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30 transition-all duration-200"
                >
                  <span>Launch Live Platform</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30 transition-all duration-200"
                >
                  <span>Request Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-gray-300 bg-[#161922] hover:text-white border border-white/10 hover:border-white/25 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Code/UI Mockup Card Preview */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl bg-[#090B0F] border border-white/10 p-5 shadow-2xl relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
              <div className="flex items-center justify-between pb-3 border-b border-white/8 text-[11px] font-mono text-gray-400">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                  <span className="ml-2 text-gray-300 font-semibold">{project.slug}.tsx</span>
                </div>
                <span className="text-blue-400">ENTERPRISE</span>
              </div>
              <div className="py-4 font-mono text-xs text-gray-300 space-y-2 leading-relaxed">
                <p className="text-gray-400">// Role: {project.role}</p>
                <p className="text-blue-400">export const SystemArchitecture = () =&gt; &#123;</p>
                <p className="pl-4 text-gray-300">
                  clientPortal: &apos;Multi-Tenant Next.js Engine&apos;,
                </p>
                <p className="pl-4 text-emerald-400">
                  syncLatency: &apos;&lt;12ms WebSocket Edge&apos;,
                </p>
                <p className="pl-4 text-sky-300">
                  security: &apos;Zero-Trust JWT + Audit Logs&apos;,
                </p>
                <p className="text-blue-400">&#125;;</p>
              </div>
              <div className="mt-2 pt-3 border-t border-white/8 flex items-center justify-between text-[11px] font-mono text-gray-400">
                <span>STATUS: IN PRODUCTION</span>
                <span className="text-blue-400">{project.year}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Horizontal Layout
  if (layout === 'horizontal') {
    return (
      <div className="group rounded-2xl bg-[#0F1218] border border-white/8 hover:border-blue-500/35 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400">
            <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/8 text-gray-300">
              {project.category}
            </span>
            <span>{project.year}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-blue-300 transition-colors">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            {project.shortDescription}
          </p>

          {project.metrics && (
            <p className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
              <span>✦</span> {project.metrics}
            </p>
          )}

          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#161922] text-gray-300 border border-white/5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-6 mt-6 border-t border-white/8 flex items-center justify-between">
          <span className="text-xs font-mono text-gray-400">{project.role}</span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 group-hover:text-blue-300 transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    );
  }

  // 3. Compact / Editorial Layout
  return (
    <div className="group rounded-2xl bg-[#0F1218] border border-white/8 hover:border-blue-500/30 transition-all duration-300 p-6 flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-gray-400">
          <span className="text-blue-400">{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-xs text-gray-400 leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs">
        <span className="text-[11px] font-mono text-gray-400">{project.role}</span>
        <Link
          href="/contact"
          className="text-blue-400 group-hover:text-blue-300 inline-flex items-center gap-1 font-medium text-xs"
        >
          <span>Explore</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};
