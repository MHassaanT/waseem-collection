import React from 'react';
import { Badge } from '@/components/ui/Badge';

export function ResellerCTA() {
  const tiers = [
    {
      name: "Silver Tier",
      discount: "10% OFF",
      minOrder: "Rs. 5,000",
      benefits: ["Access to digital catalogs", "Standard delivery rates", "WhatsApp broadcast list"],
      buttonText: "Join Silver",
      whatsappMsg: "Assalamu Alaikum! I want to join the Silver Reseller tier. My first order will be ~Rs. 5,000."
    },
    {
      name: "Gold Tier",
      discount: "18% OFF",
      minOrder: "Rs. 15,000",
      benefits: ["Priority order processing", "Discounted delivery", "Exclusive previews of new designs"],
      buttonText: "Join Gold",
      whatsappMsg: "Assalamu Alaikum! I want to join the Gold Reseller tier. My first order will be ~Rs. 15,000."
    },
    {
      name: "Platinum Tier",
      discount: "25% OFF",
      minOrder: "Rs. 30,000+",
      benefits: ["Highest margin possible", "Free delivery on large orders", "Dedicated account manager"],
      buttonText: "Join Platinum",
      whatsappMsg: "Assalamu Alaikum! I want to join the Platinum Reseller tier. My first order will be Rs. 30,000+."
    }
  ];

  return (
    <section className="py-20 bg-brand-green relative overflow-hidden">
      {/* Decorative texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('/texture-pattern.svg')]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-gold mb-4">Start Earning as a Reseller</h2>
          <p className="text-brand-cream/90 text-lg max-w-2xl mx-auto">Join Waseem Collection&apos;s reseller network and build your business with wholesale prices and exclusive margins.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-xl flex flex-col relative group transition-transform hover:-translate-y-2 duration-300">
              <div className="absolute -top-4 right-6">
                <Badge className="bg-brand-gold text-white border-none py-1.5 px-3 text-sm">{tier.discount}</Badge>
              </div>
              
              <h3 className="font-display font-bold text-2xl text-brand-dark mb-2">{tier.name}</h3>
              <p className="text-brand-muted mb-6">Min Order: <span className="font-bold text-brand-dark">{tier.minOrder}</span></p>
              
              <ul className="space-y-3 mb-8 flex-1">
                {tier.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-brand-dark">
                    <span className="text-brand-green font-bold mt-0.5">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
              
              <a 
                href={`https://wa.me/923115755332?text=${encodeURIComponent(tier.whatsappMsg)}`}
                target="_blank" rel="noopener noreferrer"
                className="w-full text-center py-3 rounded-md font-medium bg-brand-dark text-white hover:bg-brand-green transition-colors mt-auto block"
              >
                {tier.buttonText}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-brand-cream font-medium tracking-wide">🏆 Join 100+ Active Resellers Across Pakistan</p>
        </div>
      </div>
    </section>
  );
}
