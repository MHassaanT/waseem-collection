import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeading({ title, subtitle, className = '', centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : 'text-left'} ${className}`}>
      <h2 className="text-3xl md:text-4xl font-display font-semibold text-brand-dark relative inline-block pb-2">
        {title}
        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold/30 rounded-full"></span>
        <span className={`absolute bottom-0 h-[3px] bg-brand-gold rounded-full ${centered ? 'left-1/4 w-1/2' : 'left-0 w-12'}`}></span>
      </h2>
      {subtitle && <p className="mt-4 text-brand-muted max-w-2xl mx-auto text-base md:text-lg">{subtitle}</p>}
    </div>
  );
}
