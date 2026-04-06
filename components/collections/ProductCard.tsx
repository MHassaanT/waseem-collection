import React from 'react';
import Link from 'next/link';
import { Product } from '@/lib/products';
import { Badge } from '@/components/ui/Badge';
import { WhatsAppOrderButton } from '@/components/product/WhatsAppOrderButton';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-lg border border-brand-green/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full relative">
      
      {/* Badges Overlay */}
      <div className="absolute pl-3 pt-3 flex flex-col items-start gap-1.5 z-10 top-0 left-0">
        {product.isNew && (
          <Badge variant="urdu" className="shadow-sm">نئی آمد</Badge>
        )}
        <Badge variant="success" className="shadow-sm">In Stock</Badge>
      </div>

      <Link href={`/collections/${product.slug}`} className="block relative w-full aspect-[4/3] overflow-hidden bg-brand-cream text-center flex items-center justify-center">
        {/* We use CSS gradients for placeholders for now, image component is structured for real images */}
        <div className={`w-full h-full bg-gradient-to-br ${product.gender === 'Women' ? 'from-[#faedcc] to-[#ecd7a9]' : 'from-[#e1ebe1] to-[#c7dec7]'} absolute inset-0 mix-blend-multiply`}></div>
        {/* Example Image component for later use */}
        {/* <Image 
          src={product.images[0]} 
          alt={product.name}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        /> */}
      </Link>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-2">
          <Badge className="text-[10px] sm:text-xs tracking-wide uppercase">{product.fabric}</Badge>
          <span className="text-xs text-brand-muted font-medium bg-gray-100 px-2 rounded-full py-0.5">{product.gender}</span>
        </div>

        <Link href={`/collections/${product.slug}`} className="hover:text-brand-gold transition-colors block mb-1">
          <h3 className="font-display font-semibold text-lg md:text-xl text-brand-dark line-clamp-1">{product.name}</h3>
        </Link>
        <p className="font-urdu text-sm text-brand-muted mb-3 line-clamp-1 h-6">{product.nameUrdu}</p>
        
        <div className="mt-auto">
          <div className="flex items-end justify-between mb-4 pb-4 border-b border-gray-100">
            <div>
              <span className="text-xs text-brand-muted uppercase tracking-wider block mb-0.5">Wholesale Price</span>
              <span className="font-bold text-xl text-brand-gold">Rs. {product.wholesalePrice.toLocaleString()}</span>
            </div>
            <div className="text-right">
               <span className="text-xs text-brand-muted block">Min Order</span>
               <span className="font-medium text-sm text-brand-dark">{product.minOrderMeters} meters</span>
            </div>
          </div>

          <WhatsAppOrderButton 
            productName={product.name} 
            designCode={product.designCode}
          />
        </div>
      </div>

    </div>
  );
}
