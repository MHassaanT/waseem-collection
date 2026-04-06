'use client';
import React from 'react';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({}: ProductGalleryProps) {
  // Provide some placeholder colors if images are just a single gradient path or similar
  return (
    <div className="flex flex-col gap-4">
      <div className="w-full aspect-[3/4] bg-brand-cream rounded-xl border border-brand-green/10 overflow-hidden relative">
        <div className="w-full h-full bg-gradient-to-tr from-[#ecd7a9] to-[#faedcc] absolute inset-0 mix-blend-multiply"></div>
        {/* Placeholder for real images */}
        {/* <Image src={mainImage} alt={productName} fill className="object-cover" /> */}
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((_, index) => (
          <button 
            key={index}
            className={`aspect-square bg-brand-cream rounded-md border-2 overflow-hidden relative ${index === 0 ? 'border-brand-gold' : 'border-transparent hover:border-brand-gold/50'}`}
          >
            <div className="w-full h-full bg-gradient-to-tr from-[#faedcc] to-[#ecd7a9] absolute inset-0 mix-blend-multiply"></div>
          </button>
        ))}
      </div>
    </div>
  );
}
