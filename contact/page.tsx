'use client';

import React from 'react';
import { ContactForm } from '@/components/sections/ContactForm';
import { profileData } from '@/lib/data/profile';
import { Mail, ArrowUpRight, HelpCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterXIcon } from '@/components/ui/Icons';

const faqs = [
  {
    q: 'What is your typical project timeline?',
    a: 'Timelines range from 2 to 4 weeks for focused MVPs, design systems, and rapid web applications, to 2 to 3 months for complex enterprise platforms and software ecosystems.',
  },
  {
    q: 'How does engagement work with WebCraft Studios?',
    a: 'We offer both direct consulting partnerships with Bipul and full agency squad execution through WebCraft Studios Pvt. Ltd., complete with milestone tracking, NDA protections, and weekly syncs.',
  },
  {
    q: 'Are you available for international projects?',
    a: 'Yes, absolutely. We work with clients across the globe (US, Europe, Asia, Australia) with structured async communication and scheduled milestone reviews.',
  },
  {
    q: 'What technologies do you specialize in?',
    a: 'Next.js, TypeScript, React 19, Node.js, Express, Go, PostgreSQL, Redis, Tailwind CSS, Docker, Figma design systems, and Adobe creative tools.',
  },
];

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
      {/* Primary Contact Form Section */}
      <ContactForm />

      {/* Social & Direct Connections Strip */}
      <div className="p-8 rounded-3xl bg-[#0D0F15] border border-white/8 space-y-6">
        <h3 className="text-xs font-mono text-gray-400 uppercase tracking-widest">
          Direct Channels &amp; Professional Networks:
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <a
            href="https://github.com/bipuladhikari"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-[#13161F] border border-white/8 hover:border-blue-500/40 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <GithubIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              <div>
                <p className="text-sm font-semibold text-white">GitHub</p>
                <span className="text-[11px] text-gray-400">@bipuladhikari</span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
          </a>

          <a
            href="https://linkedin.com/in/bipuladhikari"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-[#13161F] border border-white/8 hover:border-blue-500/40 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <LinkedinIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              <div>
                <p className="text-sm font-semibold text-white">LinkedIn</p>
                <span className="text-[11px] text-gray-400">/in/bipuladhikari</span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
          </a>

          <a
            href="https://x.com/bipuladhikari"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-[#13161F] border border-white/8 hover:border-blue-500/40 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <TwitterXIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              <div>
                <p className="text-sm font-semibold text-white">Twitter / X</p>
                <span className="text-[11px] text-gray-400">@bipuladhikari</span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
          </a>

          <a
            href={`mailto:${profileData.email}`}
            className="p-4 rounded-2xl bg-[#13161F] border border-white/8 hover:border-blue-500/40 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              <div>
                <p className="text-sm font-semibold text-white">Email</p>
                <span className="text-[11px] text-gray-400">Direct Inquiries</span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
          </a>
        </div>
      </div>

      {/* Collaboration FAQ Section */}
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Collaboration FAQ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0F1218] border border-white/8 space-y-2.5"
            >
              <h4 className="text-base font-semibold text-white">
                {faq.q}
              </h4>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
