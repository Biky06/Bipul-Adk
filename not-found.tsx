'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Terminal, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-md w-full text-center space-y-8 relative z-10">
        {/* Terminal Diagnostic Card */}
        <div className="rounded-2xl bg-[#0F1218] border border-white/10 p-6 shadow-2xl text-left space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-white/8 text-gray-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              <span className="ml-2 text-white">diagnostics.err</span>
            </div>
            <span className="text-red-400 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              <span>ERR_ROUTE_NOT_FOUND</span>
            </span>
          </div>

          <div className="space-y-1 text-gray-300">
            <p className="text-red-400">HTTP Status: 404 (Not Found)</p>
            <p className="text-gray-400">// The requested path could not be resolved in the tree</p>
            <p className="text-blue-400">route.resolve() =&gt; null</p>
            <p className="text-gray-400">location: &apos;workspace/undefined&apos;</p>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-6xl sm:text-7xl font-mono font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
            404
          </h1>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Looks like this page took a wrong turn.
          </h2>
          <p className="text-sm text-gray-400">
            The resource you are looking for has been relocated or does not exist in this deployment.
          </p>
        </div>

        <div>
          <Button
            href="/"
            variant="primary"
            size="md"
            icon={<ArrowLeft className="w-4 h-4" />}
            iconPosition="left"
          >
            Back Home
          </Button>
        </div>
      </div>
    </div>
  );
}
