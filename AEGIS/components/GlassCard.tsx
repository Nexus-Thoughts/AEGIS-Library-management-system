
import React from 'react';
import { GLASS_CLASSES } from '../constants';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  hoverable?: boolean;
  accent?: 'peach' | 'rose' | 'none';
  noPadding?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = "", 
  title, 
  subtitle,
  hoverable = true,
  accent = 'none',
  noPadding = false
}) => {
  const accentClasses = {
    peach: 'border-[#EAB2A0]/20 shadow-[0_0_20px_rgba(234,178,160,0.05)]',
    rose: 'border-[#A76F6F]/20 shadow-[0_0_20px_rgba(167,111,111,0.05)]',
    none: 'border-white/10'
  };

  return (
    <div className={`
      ${GLASS_CLASSES} 
      ${noPadding ? 'p-0' : 'p-6'} 
      relative 
      overflow-hidden
      group
      ${hoverable ? 'hover:bg-white/5 hover:scale-[1.01] hover:shadow-2xl' : ''} 
      ${accentClasses[accent]}
      ${className}
    `}>
      {/* Inner reflection effect */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {(title || subtitle) && (
        <div className="mb-6 relative z-10 px-6 pt-6">
          {title && <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>}
          {subtitle && <p className="text-xs font-medium text-white/40 uppercase tracking-widest mt-1">{subtitle}</p>}
        </div>
      )}
      <div className={`relative z-10 h-full flex flex-col`}>
        {children}
      </div>
    </div>
  );
};
