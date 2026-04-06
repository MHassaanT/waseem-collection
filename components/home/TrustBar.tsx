import React from 'react';
import { Truck, Percent, MessageCircle, ShoppingBag } from 'lucide-react';

export function TrustBar() {
  const trustItems = [
    {
      icon: <Truck size={24} className="text-brand-gold" />,
      title: "Nationwide Delivery",
      desc: "To all major cities"
    },
    {
      icon: <ShoppingBag size={24} className="text-brand-gold" />,
      title: "Wholesale Rates",
      desc: "Direct from shop"
    },
    {
      icon: <MessageCircle size={24} className="text-brand-gold" />,
      title: "WhatsApp Ordering",
      desc: "Quick processing"
    },
    {
      icon: <Percent size={24} className="text-brand-gold" />,
      title: "Reseller Discounts",
      desc: "Up to 25% margin"
    }
  ];

  return (
    <div className="w-full bg-[#faedcc] border-y border-brand-gold/20 py-8 relative">
      {/* Background texture slightly transparent */}
      <div className="absolute inset-0 bg-brand-gold/5 mix-blend-multiply pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center sm:items-start sm:flex-row gap-3 sm:gap-4 text-center sm:text-left group">
              <div className="bg-white p-3 rounded-full shadow-sm group-hover:scale-110 transition-transform flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h4 className="font-display font-bold text-brand-dark text-lg leading-tight">{item.title}</h4>
                <p className="text-brand-muted text-sm mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
