import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ResellerCTA } from '@/components/home/ResellerCTA';
import { WhatsAppOrderButton } from '@/components/product/WhatsAppOrderButton';
import { CheckCircle2, FileText, Phone, Settings, Truck } from 'lucide-react';

export default function ResellerPage() {
  const steps = [
    {
      title: "Contact us on WhatsApp",
      description: "Send us a message with your shop name, city, and expected monthly volume.",
      icon: <Phone size={32} className="text-brand-gold" />
    },
    {
      title: "Choose Your Tier",
      description: "We will allocate you to Silver, Gold, or Platinum based on your initial deposit/order.",
      icon: <Settings size={32} className="text-brand-gold" />
    },
    {
      title: "Start Earning",
      description: "Receive unbranded images and catalogs via broadcast. Sell at retail and order wholesale.",
      icon: <FileText size={32} className="text-brand-gold" />
    }
  ];

  const faqs = [
    {
      q: "What is the minimum order quantity (MOQ)?",
      a: "For Silver retail resellers, it's Rs. 5,000. For wholesale sets, you must buy minimum 5 suits of the same design."
    },
    {
      q: "How long does delivery take?",
      a: "Standard nationwide delivery takes 3-5 working days. Priority delivery for Gold/Platinum takes 1-2 days."
    },
    {
      q: "What is your return policy?",
      a: "As a wholesale supplier, we only accept returns for defective items within 7 days of delivery. Unstitched fabric cannot be returned once cut or washed."
    },
    {
      q: "How do I get product catalogs?",
      a: "We broadcast unbranded PDF catalogs and images to all verified resellers on WhatsApp every week."
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept JazzCash, EasyPaisa, and direct Bank Transfers. Cash on Delivery (COD) is only available for Silver resellers on small orders."
    }
  ];

  return (
    <div className="py-12 bg-white">
      {/* Hero */}
      <div className="bg-brand-green py-20 px-4 mt-[-48px] pt-32 pb-24 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-gold mb-6">Waseem Collection Reseller Program</h1>
        <p className="text-brand-cream/80 text-lg max-w-2xl mx-auto">Start your own fabric business with zero inventory risk. We handle the supply, you focus on selling.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        
        {/* How It Works */}
        <div className="bg-white rounded-xl shadow-xl p-8 md:p-12 border border-brand-green/10 mb-20">
          <SectionHeading title="How It Works" subtitle="Three simple steps to start your business" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-brand-cream flex items-center justify-center mb-6 relative">
                  {step.icon}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand-gold text-white font-bold flex items-center justify-center border-4 border-white">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="font-display font-bold text-xl text-brand-dark mb-3">{step.title}</h3>
                <p className="text-brand-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reseller Tiers Component reused */}
        <div className="mb-20 rounded-xl overflow-hidden shadow-sm">
          <ResellerCTA />
        </div>

        {/* Benefits List */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-display font-bold text-brand-dark mb-8">Why Partner With Us?</h2>
            <div className="space-y-6">
              {[
                "Direct from Faisalabad — the textile hub of Pakistan",
                "High-quality fabrics with guarantee on color and weave",
                "Wide variety of Men & Women seasonal wear",
                "Fast restocking and reliable inventory",
                "Unbranded marketing materials provided",
                "Excellent customer support via WhatsApp"
              ].map((benefit, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <CheckCircle2 className="text-brand-gold shrink-0 mt-1" />
                  <p className="text-brand-dark text-lg">{benefit}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-md overflow-hidden inline-[block]">
              <WhatsAppOrderButton 
                className="w-auto px-8 py-3" 
                message="Assalamu Alaikum! I'm interested in becoming a reseller with Waseem Collection. Please share details about your reseller program."
              />
            </div>
          </div>
          <div className="h-full bg-brand-cream rounded-xl min-h-[400px] border border-brand-green/10 p-8 flex flex-col justify-center">
            {/* Placeholder for promotional image or graphic */}
            <div className="text-center opacity-50">
               <Truck size={64} className="mx-auto mb-4 text-brand-green" />
               <p className="font-display text-2xl text-brand-dark">Fast Nationwide Delivery</p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto mb-20">
          <SectionHeading title="Frequently Asked Questions" />
          <div className="space-y-6 mt-10">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-brand-cream p-6 rounded-lg border border-brand-green/10">
                <h4 className="font-display font-bold text-xl text-brand-dark mb-2">{faq.q}</h4>
                <p className="text-brand-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
