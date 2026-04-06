import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[80vh] md:min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-brand-green to-brand-light-green">
      {/* Decorative texture overlay */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l1.373 1.373v-1.373h-1.373zm-2.746 0l2.746 2.746v-1.373l-1.373-1.373h-1.373zm-2.746 0l5.492 5.492v-1.373l-4.119-4.119h-1.373zm-2.746 0l8.238 8.238v-1.373l-6.865-6.865h-1.373z' fill='%23FAF7F2' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E\")" }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Content */}
          <div className="animate-fade-up max-w-2xl">
            <Badge variant="urdu" className="mb-6 opacity-0 animate-fade-in" style={{ animationDelay: '200ms' }}>
              نئی کلیکشن 2024
            </Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-brand-cream leading-tight mb-6">
              Premium Unstitched Fabrics — <span className="text-brand-gold">Wholesale Rates</span> Across Pakistan
            </h1>
            <p className="text-lg md:text-xl text-brand-cream/80 mb-8 max-w-lg leading-relaxed">
              Men & Women collections. Special discounts for resellers. Near Haqbaho Chowk, Millat Road, Faisalabad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/collections" passHref>
                <Button size="lg" className="w-full sm:w-auto text-lg gap-2">
                  Browse Collections →
                </Button>
              </Link>
              <Link href="/reseller" passHref>
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg border-brand-cream text-brand-cream hover:bg-brand-cream hover:text-brand-green">
                  Become a Reseller
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column - Decorative Grid */}
          <div className="hidden lg:grid grid-cols-2 gap-4 h-[600px] animate-fade-in" style={{ animationDelay: '400ms' }}>
            <div className="space-y-4 pt-12">
              <div className="h-64 rounded-xl bg-gradient-to-tr from-brand-gold/80 to-[#ecd7a9] shadow-xl overflow-hidden relative">
                {/* Placeholder Image */}
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
              </div>
              <div className="h-80 rounded-xl bg-gradient-to-bl from-[#2A6E55] to-brand-green shadow-xl overflow-hidden relative">
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-80 rounded-xl bg-gradient-to-tr from-[#317058] to-[#1A4A3A] shadow-xl overflow-hidden relative">
                <div className="absolute inset-0 bg-white/10 mix-blend-overlay"></div>
              </div>
              <div className="h-64 rounded-xl bg-gradient-to-br from-[#d9b061] to-brand-gold shadow-xl overflow-hidden relative">
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
