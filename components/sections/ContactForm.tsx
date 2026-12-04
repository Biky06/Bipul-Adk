'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Sparkles, Mail, MapPin, ExternalLink } from 'lucide-react';
import { submitContactInquiry } from '@/lib/api';
import { profileData } from '@/lib/data/profile';
import { Button } from '@/components/ui/Button';

const projectTypes = [
  'Web Application (Next.js / React)',
  'Custom Software & API Engineering',
  'UI/UX Design & Design System',
  'Brand Identity & Graphic Design',
  'Mobile Application Development',
  'SaaS MVP Scaffolding',
  'WebCraft Studios Agency Retainer',
  'Other / Strategic Advisory',
];

const budgetRanges = [
  '$1,000 - $3,000',
  '$3,000 - $7,500',
  '$7,500 - $15,000',
  '$15,000+',
  'Flexible / Discussion',
];

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    projectType: projectTypes[0],
    budget: budgetRanges[1],
    message: '',
    _hp_company: '', // Honeypot field (hidden from genuine users)
  });

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setStatusMessage('Please fill in all required fields before submitting.');
      return;
    }

    setIsLoading(true);
    setStatus('idle');

    try {
      const response = await submitContactInquiry(formData);

      if (response.success) {
        setStatus('success');
        setStatusMessage(
          response.message ||
            'Thank you for reaching out! Bipul will review your inquiry and get back to you promptly.'
        );
        setFormData({
          name: '',
          email: '',
          subject: '',
          projectType: projectTypes[0],
          budget: budgetRanges[1],
          message: '',
          _hp_company: '',
        });
      } else {
        setStatus('error');
        setStatusMessage(response.error || 'Failed to submit inquiry. Please try again.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network error occurred. You can reach out directly via email.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Left Column: Direct contact info & brand context */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Initiate Collaboration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
            Have an idea?<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
              Let&apos;s build it.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Whether you need a full-scale web application, high-fidelity UI/UX design system, brand identity, or an enterprise engineering partnership through WebCraft Studios, let&apos;s start the conversation.
          </p>
        </div>

        {/* Quick Contact Cards */}
        <div className="space-y-4">
          <a
            href={`mailto:${profileData.email}`}
            className="flex items-start gap-4 p-4 rounded-xl bg-[#11141D] border border-white/8 hover:border-blue-500/40 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-gray-400">Direct Inquiries</span>
              <p className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                {profileData.email}
              </p>
              <span className="text-[11px] text-gray-400">Typical response within 24 hours</span>
            </div>
          </a>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-[#11141D] border border-white/8">
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-gray-400">Headquarters &amp; Base</span>
              <p className="text-sm font-semibold text-white">{profileData.location}</p>
              <span className="text-[11px] text-gray-400">Working seamlessly across global timezones</span>
            </div>
          </div>

          <a
            href={profileData.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 p-4 rounded-xl bg-[#11141D] border border-white/8 hover:border-blue-500/40 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
              <ExternalLink className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-gray-400">Company Agency</span>
              <p className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                {profileData.companyName}
              </p>
              <span className="text-[11px] text-gray-400">
                &ldquo;{profileData.companyTagline}&rdquo;
              </span>
            </div>
          </a>
        </div>
      </div>

      {/* Right Column: Interactive Form */}
      <div className="lg:col-span-7 rounded-3xl bg-[#0F1218] border border-white/10 p-6 sm:p-10 shadow-2xl relative">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Honeypot field (hidden from humans, catches bots) */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="_hp_company">Company Website URL</label>
            <input
              type="text"
              id="_hp_company"
              name="_hp_company"
              tabIndex={-1}
              autoComplete="off"
              value={formData._hp_company}
              onChange={handleChange}
            />
          </div>

          {/* Name & Email row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-mono text-gray-300 uppercase tracking-wider">
                Your Name <span className="text-blue-400">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Alex Morgan"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#141720] border border-white/10 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-white placeholder-gray-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-mono text-gray-300 uppercase tracking-wider">
                Email Address <span className="text-blue-400">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="alex@company.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#141720] border border-white/10 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-white placeholder-gray-500 transition-colors"
              />
            </div>
          </div>

          {/* Project Type & Budget row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="projectType" className="text-xs font-mono text-gray-300 uppercase tracking-wider">
                Project Category
              </label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#141720] border border-white/10 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-white transition-colors"
              >
                {projectTypes.map((type) => (
                  <option key={type} value={type} className="bg-[#141720] text-white">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="budget" className="text-xs font-mono text-gray-300 uppercase tracking-wider">
                Estimated Scope / Budget
              </label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#141720] border border-white/10 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-white transition-colors"
              >
                {budgetRanges.map((range) => (
                  <option key={range} value={range} className="bg-[#141720] text-white">
                    {range}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <label htmlFor="subject" className="text-xs font-mono text-gray-300 uppercase tracking-wider">
              Project Title or Objective
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="e.g. Next-Gen Fintech Web Platform & Brand Redesign"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#141720] border border-white/10 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-white placeholder-gray-500 transition-colors"
            />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <label htmlFor="message" className="text-xs font-mono text-gray-300 uppercase tracking-wider">
              Project Details &amp; Vision <span className="text-blue-400">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Tell me about your product requirements, timeline expectations, goals, and technical ambitions..."
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#141720] border border-white/10 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-white placeholder-gray-500 transition-colors resize-y min-h-[110px]"
            />
          </div>

          {/* Feedback states */}
          {status === 'success' && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {status === 'error' && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2 flex items-center justify-between">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              icon={<Send className="w-4 h-4" />}
              iconPosition="right"
              className="w-full sm:w-auto"
            >
              Send Message
            </Button>
            <span className="hidden sm:inline text-[11px] font-mono text-gray-400">
              Direct transmission to Bipul Adhikari
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};
