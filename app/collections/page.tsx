'use client';
import React, { useState, useMemo } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FilterBar } from '@/components/collections/FilterBar';
import { ProductCard } from '@/components/collections/ProductCard';
import { products } from '@/lib/products';

export default function CollectionsPage() {
  const [filters, setFilters] = useState({
    gender: 'All',
    fabric: 'All',
    season: 'All',
    sort: 'Newest'
  });

  const filteredProducts = useMemo(() => {
    let result = products;

    if (filters.gender !== 'All') {
      result = result.filter(p => p.gender === filters.gender);
    }
    if (filters.fabric !== 'All') {
      result = result.filter(p => p.fabric === filters.fabric);
    }
    if (filters.season !== 'All') {
      result = result.filter(p => p.season === filters.season);
    }

    if (filters.sort === 'Price: Low to High') {
      result = [...result].sort((a, b) => a.wholesalePrice - b.wholesalePrice);
    } else if (filters.sort === 'Price: High to Low') {
      result = [...result].sort((a, b) => b.wholesalePrice - a.wholesalePrice);
    } else {
      // Newest first
      result = [...result].sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
    }

    return result;
  }, [filters]);

  return (
    <div className="py-12 bg-brand-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Wholesale Collections" 
          subtitle="Browse our full range of premium unstitched fabrics at wholesale rates." 
          centered={false} 
        />
        
        <FilterBar filters={filters} setFilters={setFilters} />

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg border border-brand-green/10">
            <h3 className="text-xl font-display font-bold text-brand-dark mb-2">No products found</h3>
            <p className="text-brand-muted">Try adjusting your filters to find what you&apos;re looking for.</p>
            <button 
              onClick={() => setFilters({ gender: 'All', fabric: 'All', season: 'All', sort: 'Newest' })}
              className="mt-6 text-brand-gold underline hover:text-brand-dark transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
