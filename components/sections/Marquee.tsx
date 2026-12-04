'use client';

import React from 'react';

const marqueeItems = [
  'SOFTWARE DEVELOPMENT',
  'WEB DEVELOPMENT',
  'UI/UX ARCHITECTURE',
  'GRAPHIC DESIGN',
  'BRAND IDENTITY',
  'DIGITAL PRODUCTS',
  'WORKFLOW AUTOMATION',
  'WEBCRAFT STUDIOS',
  'NEXT.JS ENGINEERING',
  'SYSTEM DESIGN',
];

export const Marquee: React.FC = () => {
  return (
    <div className="relative w-full py-4 border-y border-white/8 bg-[#090B0F] overflow-hidden select-none">
      {/* Edge gradient masks for smooth fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#08090B] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#08090B] to-transparent z-10 pointer-events-none" />

      <div className="flex animate-ticker">
        {/* Double the list to ensure seamless infinite looping */}
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 px-6 shrink-0">
            <span className="font-mono text-xs sm:text-sm font-medium tracking-widest text-gray-400 hover:text-white transition-colors">
              {item}
            </span>
            <span className="text-blue-500 font-bold text-xs">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
