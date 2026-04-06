'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { usePathname as getPathname } from 'next/navigation';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = getPathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Collections', href: '/collections' },
    { name: 'Reseller Program', href: '/reseller' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <div className="bg-brand-green text-brand-cream text-xs sm:text-sm py-2 px-4 text-center border-b border-brand-green/20">
        <p>📦 Nationwide Delivery | 💬 WhatsApp Orders | 🏷️ Special Reseller Rates</p>
      </div>

      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${isScrolled ? 'bg-brand-cream/90 backdrop-blur-md shadow-sm py-3' : 'bg-brand-cream py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <ShoppingBag className="text-brand-gold h-6 w-6 group-hover:scale-110 transition-transform" />
              <span className="font-display font-semibold text-2xl tracking-wide text-brand-dark">Waseem Collection</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`text-sm uppercase tracking-wider relative group font-medium transition-colors ${pathname === link.href ? 'text-brand-gold' : 'text-brand-dark hover:text-brand-gold'}`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-[2px] bg-brand-gold transition-all duration-300 ${pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </Link>
              ))}
            </nav>

            {/* Mobile Hamburger Button */}
            <button 
              className="md:hidden text-brand-dark hover:text-brand-gold transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-0 z-50 bg-black/50 transition-opacity md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)}>
        <div 
          className={`fixed inset-y-0 right-0 w-64 bg-brand-cream shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-4 border-b border-brand-green/10">
            <span className="font-display font-semibold text-xl text-brand-dark">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu" className="text-brand-dark hover:text-brand-gold">
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col flex-1 p-6 space-y-6 overflow-y-auto">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className={`text-lg font-medium tracking-wide ${pathname === link.href ? 'text-brand-gold' : 'text-brand-dark hover:text-brand-gold'}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
