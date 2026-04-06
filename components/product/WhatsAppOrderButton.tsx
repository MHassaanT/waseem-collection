'use client';
import React from 'react';
import { Button } from '@/components/ui/Button';
import { MessageCircle } from 'lucide-react';

interface WhatsAppOrderButtonProps {
  productName?: string;
  designCode?: string;
  className?: string;
  isFloating?: boolean;
  message?: string;
}

export function WhatsAppOrderButton({ productName, designCode, className = '', isFloating = false, message }: WhatsAppOrderButtonProps) {
  const handleWhatsApp = () => {
    let text = message || "Assalamu Alaikum! I found Waseem Collection online and would like to inquire about your unstitched fabrics.";
    
    if (!message && productName && designCode) {
      text = `Assalamu Alaikum! I'd like to order *${productName}* (Code: ${designCode}). Please confirm availability and delivery details.`;
    }
    
    const url = `https://wa.me/923115755332?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (isFloating) {
    return (
      <button 
        onClick={handleWhatsApp}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 active:scale-95 ${className}`}
        aria-label="Order via WhatsApp"
      >
        <MessageCircle size={28} />
      </button>
    );
  }

  return (
    <Button variant="whatsapp" className={`w-full gap-2 ${className}`} onClick={handleWhatsApp}>
      <MessageCircle size={20} />
      Order via WhatsApp
    </Button>
  );
}
