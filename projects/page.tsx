'use client';

import React, { useState } from 'react';
import { projectsData, ProjectCategory } from '@/lib/data/projects';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { Code2, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const categories: ProjectCategory[] = [
  'All',
  'Software Development',
  'Web Development',
  'UI/UX',
  'Digital Product',
  'Brand Identity',
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
          <Code2 className="w-3.5 h-3.5" />
          <span>Engineered Systems &amp; Visual Design</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Selected Works &amp;<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-200">
            Digital Products.
          </span>
        </h1>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
          A showcase of enterprise client platforms, UI/UX systems, open-source architectures, and digital products engineered by Bipul Adhikari and WebCraft Studios Pvt. Ltd.
        </p>
      </div>

      {/* Category filter tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-white/8">
        <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400 mr-2">
          <Filter className="w-3.5 h-3.5" />
          <span>FILTER:</span>
        </div>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-[#11141D] text-gray-400 hover:text-white border border-white/5 hover:border-white/10'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} layout="horizontal" />
        ))}
      </div>

      {/* Bottom Consultation Box */}
      <div className="p-8 sm:p-12 rounded-3xl bg-[#0F1218] border border-white/10 text-center space-y-4 max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold text-white tracking-tight">
          Looking for a custom software solution or design system?
        </h3>
        <p className="text-sm text-gray-300">
          We build custom web architectures, scalable APIs, and bespoke brand design for innovative enterprises through WebCraft Studios.
        </p>
        <div className="pt-2">
          <Button href="/contact" variant="primary" size="md">
            Discuss Your Project Scope
          </Button>
        </div>
      </div>
    </div>
  );
}
