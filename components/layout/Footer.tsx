'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { profileData } from '@/lib/data/profile';
import { GithubIcon, LinkedinIcon, TwitterXIcon } from '@/components/ui/Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-white/8 bg-[#08090B] pt-16 pb-12 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/8">
          {/* Brand info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center font-mono font-bold text-white text-sm shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                BA
              </div>
              <span className="font-semibold text-lg text-white tracking-tight">
                {profileData.name}
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Programmer, Graphic Designer, and ntrepreneur. Founder & CEO of{' '}
              <a
                href={profileData.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 font-medium underline underline-offset-4 decoration-blue-500/40"
              >
                {profileData.companyName}
              </a>
              . Crafting digital systems where code meets creativity.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for select software & design partnerships</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About & Journey
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-400 hover:text-white transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white transition-colors">
                  Capabilities & Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* WebCraft Studios & Connect */}
          <div className="md:col-span-4 space-y-4">
            <div className="p-4 rounded-xl bg-[#111318] border border-white/8 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-blue-400 tracking-wider uppercase">
                  Venture Spotlight
                </span>
                <span className="text-[10px] bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/20">
                  Pvt. Ltd.
                </span>
              </div>
              <h5 className="text-sm font-semibold text-white">
                WebCraft Studios
              </h5>
              <p className="text-xs text-gray-400">
                Full-cycle software engineering, brand identity, and modern digital product agency.
              </p>
              <a
                href={profileData.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-medium pt-1"
              >
                <span>Visit Company</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/bipuladhikari"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#111318] border border-white/8 text-gray-400 hover:text-white hover:border-blue-500/40 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/bipuladhikari"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#111318] border border-white/8 text-gray-400 hover:text-white hover:border-blue-500/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/bipuladhikari"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#111318] border border-white/8 text-gray-400 hover:text-white hover:border-blue-500/40 transition-colors"
                aria-label="Twitter / X Profile"
              >
                <TwitterXIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@bipuladhikari.com"
                className="p-2 rounded-lg bg-[#111318] border border-white/8 text-gray-400 hover:text-white hover:border-blue-500/40 transition-colors"
                aria-label="Send direct email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Bipul Adhikari. All rights reserved.</p>
          <p className="font-mono text-gray-400">
            Designed &amp; built with code and creativity.
          </p>
        </div>
      </div>
    </footer>
  );
};
