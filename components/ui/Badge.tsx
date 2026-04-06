import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'urdu';
}

export function Badge({ className = '', variant = 'default', children, ...props }: BadgeProps) {
  const baseStyles = 'inline-flex items-center rounded-sm px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-gold';
  
  const variants = {
    default: 'bg-brand-green/10 text-brand-green border border-brand-green/20',
    success: 'bg-[#25D366]/10 text-[#20bd5a] border border-[#25D366]/20',
    warning: 'bg-amber-100 text-amber-800 border border-amber-200',
    urdu: 'font-urdu bg-brand-gold/20 text-brand-dark px-3 py-1 text-sm border border-brand-gold/30',
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
}
