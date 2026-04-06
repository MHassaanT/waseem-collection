import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WhatsAppOrderButton } from '@/components/product/WhatsAppOrderButton';

export default function AboutPage() {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <div>
            <SectionHeading title="About Waseem Collection" centered={false} />
            <div className="prose prose-lg text-brand-muted mt-6 space-y-6">
              <p>
                Established in Faisalabad — the heart of Pakistan&apos;s textile industry — Waseem Collection has grown into a trusted wholesale supplier of unstitched fabrics. We specialize in both men&apos;s and women&apos;s collections, offering high-quality Lawn, Khaddar, Cotton, Velvet, and Chiffon.
              </p>
              <p>
                Our mission is simple: To provide premium unstitched fabrics at the most competitive wholesale rates, enabling retailers and resellers across Pakistan to grow their businesses.
              </p>
              <p className="font-semibold text-brand-dark">
                We believe in honest pricing, unmatched quality, and building long-term relationships with our partners.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="bg-brand-cream p-4 rounded-lg text-center border border-brand-green/10 shadow-sm">
                <h4 className="font-display font-bold text-3xl text-brand-gold mb-1">10+</h4>
                <p className="text-sm text-brand-dark font-medium">Years Experience</p>
              </div>
              <div className="bg-brand-cream p-4 rounded-lg text-center border border-brand-green/10 shadow-sm">
                <h4 className="font-display font-bold text-3xl text-brand-gold mb-1">100+</h4>
                <p className="text-sm text-brand-dark font-medium">Active Resellers</p>
              </div>
              <div className="bg-brand-cream p-4 rounded-lg text-center border border-brand-green/10 shadow-sm sm:col-span-1 col-span-2">
                <h4 className="font-display font-bold text-3xl text-brand-gold mb-1">100%</h4>
                <p className="text-sm text-brand-dark font-medium">Quality Guarantee</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            {/* Decorative Image Placeholder */}
            <div className="aspect-[4/5] rounded-tl-full rounded-br-full bg-gradient-to-tr from-brand-green to-[#2A6E55] shadow-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('/texture-pattern.svg')] opacity-20 mix-blend-overlay"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-brand-green/10 max-w-xs">
              <h4 className="font-display font-bold text-xl text-brand-dark mb-2">Visit Us</h4>
              <p className="text-brand-muted text-sm pb-4 mb-4 border-b border-brand-green/10">Near Haqbaho Chowk, Millat Road 140, Faisalabad</p>
              <p className="text-sm font-semibold text-brand-dark">Mon - Sat: 11:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        <div className="bg-[#faedcc]/30 rounded-2xl p-8 md:p-12 border border-brand-gold/20 text-center max-w-4xl mx-auto">
          <SectionHeading title="Partner With Us Today" />
          <p className="text-lg text-brand-muted mb-8 max-w-2xl mx-auto">Whether you are a retail customer looking for premium suits or a business owner wanting wholesale rates, we are ready to serve you.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <WhatsAppOrderButton className="sm:w-auto px-8" />
          </div>
        </div>

      </div>
    </div>
  );
}
