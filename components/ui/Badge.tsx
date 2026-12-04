import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'gray' | 'outline' | 'pulse';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'gray',
  className = '',
}) => {
  const variantStyles = {
    blue: 'bg-blue-500/10 text-blue-400 border border-blue-500/25',
    gray: 'bg-white/5 text-gray-300 border border-white/10',
    outline: 'bg-transparent text-gray-400 border border-white/10',
    pulse: 'bg-blue-500/10 text-blue-300 border border-blue-500/30 font-medium',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono tracking-wide ${variantStyles} ${className}`}
    >
      {variant === 'pulse' && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
        </span>
      )}
      {children}
    </span>
  );
};
