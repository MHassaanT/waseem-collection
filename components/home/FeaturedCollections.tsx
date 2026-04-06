import React from 'react';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductCard } from '@/components/collections/ProductCard';
import { products } from '@/lib/products';
import { Button } from '@/components/ui/Button';

export function FeaturedCollections() {
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 6);

  return (
    <section className="py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="New Arrivals" subtitle="Explore our latest collection of premium unstitched fabrics." />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12 mb-12">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/collections" passHref>
            <Button variant="outline" size="lg" className="px-8">
              View All Collections →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
