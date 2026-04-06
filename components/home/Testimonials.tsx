import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Star } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    {
      name: "Ayesha Bibi",
      city: "Lahore",
      text: "The Khaddar quality is exceptionally good for winter. Very satisfied with the quick delivery and pricing. As a reseller, my customers love the prints.",
      rating: 5
    },
    {
      name: "Usman Tariq",
      city: "Islamabad",
      text: "Ordered men's wash and wear for Eid. The fabric feels premium and stitching it was a breeze for my tailor. Will order again.",
      rating: 5
    },
    {
      name: "Sara Ahmed",
      city: "Karachi",
      text: "Waseem Collection's customer service on WhatsApp is very helpful. They guided me with pictures before I placed a bulk order for my boutique.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-[#faedcc]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="What Our Customers Say" subtitle="Trusted by resellers and customers across Pakistan." />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)] border border-brand-gold/10">
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-brand-dark md:text-lg mb-6 italic">&quot;{review.text}&quot;</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center font-display font-bold text-brand-green">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark text-sm">{review.name}</h4>
                  <p className="text-xs text-brand-muted">{review.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
