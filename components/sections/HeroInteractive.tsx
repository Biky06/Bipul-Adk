'use client';

import React, { useState } from 'react';
import { Terminal, Code2, Sparkles, Check, Copy } from 'lucide-react';
import { motion } from 'framer-motion';

const codeSnippets = {
  architecture: `// bipul-adhikari / core-philosophy.ts
import { Engineering, Aesthetics, Business } from '@craft/foundations';

export const digitalExperience = async (vision: Idea): Promise<Product> => {
  const system = await Engineering.architect({
    framework: 'Next.js 15 (App Router)',
    runtime: 'Edge Telemetry & TypeScript',
    performanceTarget: '99+ Core Web Vitals',
  });

  const identity = Aesthetics.compose({
    visuals: 'Editorial Typography & Spatial Geometry',
    interaction: 'Fluid Micro-animations & Spring Physics',
  });

  return Business.scale({
    engine: system,
    brand: identity,
    venture: 'WebCraft Studios Pvt. Ltd.',
  });
};`,
  venture: `// webcraft-studios.config.ts
export default defineConfig({
  company: 'WebCraft Studios Pvt. Ltd.',
  founder: 'Bipul Adhikari',
  role: 'Founder & CEO',
  slogan: 'We Craft Ideas Into Reality.',
  offerings: [
    'Enterprise Web Development',
    'Custom Software Engineering',
    'Bespoke UI/UX & Design Systems',
    'AI Workflows & SaaS MVPs',
  ],
  standard: 'World-Class Quality / Zero Bloat',
});`,
  tokens: `/* aura-tokens.css - Precision Spatial System */
:root {
  --canvas-bg: #08090B;
  --canvas-surface: #111318;
  --accent-electric: #3B82F6;
  --font-display: 'Space Grotesk', sans-serif;
  --font-interface: 'Inter', sans-serif;
  --grid-unit: 8px;
  --motion-easing: cubic-bezier(0.16, 1, 0.3, 1);
}`,
};

type TabKey = keyof typeof codeSnippets;

export const HeroInteractive: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('architecture');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="w-full rounded-2xl bg-[#0E1117] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden backdrop-blur-xl relative group"
    >
      {/* Subtle border glow effect */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-blue-500/20 via-sky-500/10 to-indigo-500/20 opacity-40 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />

      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#090B0F] border-b border-white/8 select-none">
        {/* Window controls */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-600/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-600/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/80 border border-green-600/50" />
          <span className="ml-2 text-xs font-mono text-gray-400 hidden sm:inline-flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-blue-400" />
            <span>workspace/bipul-adhikari</span>
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-[#13161F] p-1 rounded-lg border border-white/5">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
              activeTab === 'architecture'
                ? 'bg-blue-600/20 text-blue-400 font-medium border border-blue-500/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            philosophy.ts
          </button>
          <button
            onClick={() => setActiveTab('venture')}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
              activeTab === 'venture'
                ? 'bg-blue-600/20 text-blue-400 font-medium border border-blue-500/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            webcraft.config
          </button>
          <button
            onClick={() => setActiveTab('tokens')}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
              activeTab === 'tokens'
                ? 'bg-blue-600/20 text-blue-400 font-medium border border-blue-500/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            tokens.css
          </button>
        </div>

        {/* Copy snippet button */}
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          title="Copy snippet"
          aria-label="Copy code snippet"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Code Editor Window */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-gray-300">
        <pre className="selection:bg-blue-500/30 selection:text-white">
          <code>{codeSnippets[activeTab]}</code>
        </pre>
      </div>

      {/* Terminal Status Footer */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#090B0F]/90 border-t border-white/5 text-[11px] font-mono text-gray-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-gray-300">SYSTEM STATUS: OPTIMAL</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-blue-400">
            <Sparkles className="w-3 h-3" />
            <span>Code + Creativity</span>
          </span>
          <span className="hidden sm:inline text-gray-400">UTF-8 • TS 5.7</span>
        </div>
      </div>
    </motion.div>
  );
};
