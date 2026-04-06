import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-cream border-t border-brand-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          
          {/* Brand Info */}
          <div>
            <span className="font-display font-semibold text-3xl tracking-wide text-brand-gold mb-4 block">Waseem Collection</span>
            <p className="text-brand-cream/80 text-sm mb-6 max-w-sm">
              Quality Fabrics, Wholesale Prices, Nationwide Reach. 
              Serving retailers and resellers across Pakistan with premium unstitched men&apos;s and women&apos;s clothing.
            </p>
            <a href="https://instagram.com/waseem_collection_" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand-gold hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              <span>@waseem_collection_</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl font-bold mb-4 text-brand-cream border-b border-brand-green/30 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/collections" className="text-brand-cream/80 hover:text-brand-gold transition-colors block">All Collections</Link></li>
              <li><Link href="/reseller" className="text-brand-cream/80 hover:text-brand-gold transition-colors block">Reseller Program</Link></li>
              <li><Link href="/about" className="text-brand-cream/80 hover:text-brand-gold transition-colors block">About Us</Link></li>
              <li><Link href="/contact" className="text-brand-cream/80 hover:text-brand-gold transition-colors block">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-xl font-bold mb-4 text-brand-cream border-b border-brand-green/30 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-gold mt-1 shrink-0" size={20} />
                <span className="text-brand-cream/80 text-sm">Near Haqbaho Chowk, Millat Road 140,<br />Faisalabad, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-gold shrink-0" size={20} />
                <span className="text-brand-cream/80 text-sm" dir="ltr">+92 311 575 5332</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="text-brand-gold shrink-0" size={20} />
                <span className="text-brand-cream/80 text-sm">WhatsApp Orders Accepted</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-brand-cream/10 text-center md:flex md:justify-between md:items-center">
          <p className="text-brand-cream/60 text-sm">
            &copy; {new Date().getFullYear()} Waseem Collection. All rights reserved.
          </p>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="bg-brand-light-green py-3 text-center">
        <a 
          href="https://wa.me/923115755332?text=Assalamu%20Alaikum!%20I%20found%20Waseem%20Collection%20online."
          target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 text-white font-medium hover:scale-105 transition-transform"
        >
          <MessageCircle size={18} className="text-[#25D366]" />
          Order via WhatsApp anytime
        </a>
      </div>
    </footer>
  );
}
