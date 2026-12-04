'use client';

import React, { useState } from 'react';
import { skillCategoriesData, SkillItem } from '@/lib/data/skills';
import { Code2, Palette, Wrench, Sparkles } from 'lucide-react';

export const SkillCategory: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('development');

  const currentCategory =
    skillCategoriesData.find((c) => c.id === activeTab) || skillCategoriesData[0];

  const getIcon = (id: string) => {
    switch (id) {
      case 'development':
        return Code2;
      case 'design':
        return Palette;
      case 'tools':
        return Wrench;
      default:
        return Sparkles;
    }
  };

  return (
    <div className="space-y-8">
      {/* Category selector tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#0E1117] border border-white/8 w-fit">
        {skillCategoriesData.map((cat) => {
          const isSelected = activeTab === cat.id;
          const Icon = getIcon(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Category summary banner */}
      <div className="p-6 rounded-2xl bg-[#11141D] border border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
            {currentCategory.badge}
          </span>
          <h3 className="text-xl font-bold text-white tracking-tight">
            {currentCategory.title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed">
            {currentCategory.description}
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 shrink-0 self-start sm:self-auto">
          {currentCategory.skills.length} Specialized Capabilities
        </span>
      </div>

      {/* Skills Grid with visual proficiency meters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {currentCategory.skills.map((skill: SkillItem) => (
          <div
            key={skill.name}
            className="p-5 rounded-xl bg-[#0F1218] border border-white/8 hover:border-blue-500/30 transition-all duration-200 space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-sm text-white group-hover:text-blue-300 transition-colors">
                {skill.name}
              </h4>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {skill.level}
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed min-h-[32px]">
              {skill.description}
            </p>

            {/* Visual meter bar */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-[10px] font-mono text-gray-400">
                <span>Fidelity</span>
                <span>{skill.proficiency}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full transition-all duration-500"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
