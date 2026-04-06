import React from 'react';
import { notFound } from 'next/navigation';
import { products } from '@/lib/products';
import { Badge } from '@/components/ui/Badge';
import { ProductGallery } from '@/components/product/ProductGallery';
import { WhatsAppOrderButton } from '@/components/product/WhatsAppOrderButton';
import { ProductCard } from '@/components/collections/ProductCard';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find(p => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter(p => p.fabric === product.fabric && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Gallery */}
          <ProductGallery images={product.images} productName={product.name} />

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-6">
              <div className="flex gap-2 mb-4">
                <Badge>{product.fabric}</Badge>
                <Badge variant="default" className="bg-gray-100 text-brand-dark border-gray-200">{product.gender}</Badge>
                {product.isNew && <Badge variant="urdu">نئی آمد</Badge>}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brand-dark mb-2">{product.name}</h1>
              <p className="text-brand-muted">Design Code: <span className="font-semibold text-brand-dark">{product.designCode}</span></p>
            </div>

            <div className="mb-6 pb-6 border-b border-brand-green/10">
              <span className="text-sm text-brand-muted uppercase tracking-wider block mb-1">Wholesale Price</span>
              <div className="flex items-end gap-3">
                <span className="text-3xl font-bold text-brand-gold">Rs. {product.wholesalePrice.toLocaleString()}</span>
                <span className="text-sm text-brand-muted mb-1">/ suit</span>
              </div>
            </div>

            <div className="mb-8 space-y-4">
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-brand-muted">Minimum Order</span>
                <span className="font-medium text-brand-dark">{product.minOrderMeters} meters</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-brand-muted">Availability</span>
                <span className={product.inStock ? "text-green-600 font-medium" : "text-red-500 font-medium"}>
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-brand-muted">Season</span>
                <span className="font-medium text-brand-dark">{product.season}</span>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="font-display text-xl font-bold mb-3">Description</h3>
              <p className="text-brand-muted mb-4">{product.description}</p>
              <p className="font-urdu text-lg leading-loose text-brand-dark text-right bg-brand-cream p-4 rounded-md border border-brand-gold/20 shadow-sm">
                {product.descriptionUrdu}
              </p>
            </div>

            <div className="mt-auto">
              <WhatsAppOrderButton 
                productName={product.name} 
                designCode={product.designCode} 
                className="py-4 text-lg"
              />
              <p className="text-center text-xs text-brand-muted mt-3">Clicking will open WhatsApp with a pre-filled message.</p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-12 border-t border-brand-green/10">
            <h2 className="text-2xl font-display font-bold text-brand-dark mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(related => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
