'use client';
import React, { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Assalamu Alaikum! My name is ${formData.name} from ${formData.city}. Phone: ${formData.phone}. Message: ${formData.message}`;
    const url = `https://wa.me/923115755332?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="py-12 bg-brand-cream/30 min-h-screen">
      <div className="bg-brand-light-green py-3 text-center text-white mb-10 w-full mt-[-48px]">
        <p className="text-sm font-medium">⚡ We typically respond within 1 hour on WhatsApp during business hours.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading title="Get in Touch" subtitle="We are here to help with your wholesale and retail inquiries." />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          
          {/* Contact Details & Methods */}
          <div className="flex flex-col gap-6">
             <div className="bg-white p-6 rounded-xl border border-brand-green/10 shadow-sm flex items-start gap-4 hover:border-brand-gold/30 transition-colors">
               <div className="p-3 bg-brand-cream rounded-full shrink-0">
                 <MessageCircle className="text-brand-green" size={24} />
               </div>
               <div>
                 <h3 className="font-display font-bold text-xl text-brand-dark mb-1">WhatsApp Us</h3>
                 <p className="text-brand-muted text-sm mb-3">Fastest way to get catalog and prices.</p>
                 <a href="https://wa.me/923115755332" target="_blank" rel="noopener noreferrer" className="text-brand-gold font-medium hover:underline">+92 311 575 5332</a>
               </div>
             </div>

             <div className="bg-white p-6 rounded-xl border border-brand-green/10 shadow-sm flex items-start gap-4 hover:border-brand-gold/30 transition-colors">
               <div className="p-3 bg-brand-cream rounded-full shrink-0">
                 <Phone className="text-brand-green" size={24} />
               </div>
               <div>
                 <h3 className="font-display font-bold text-xl text-brand-dark mb-1">Call Us</h3>
                 <p className="text-brand-muted text-sm mb-3">Speak directly to our sales team.</p>
                 <a href="tel:+923115755332" className="text-brand-gold font-medium hover:underline">+92 311 575 5332</a>
               </div>
             </div>

             <div className="bg-white p-6 rounded-xl border border-brand-green/10 shadow-sm flex items-start gap-4 hover:border-brand-gold/30 transition-colors">
               <div className="p-3 bg-brand-cream rounded-full shrink-0">
                 <MapPin className="text-brand-green" size={24} />
               </div>
               <div>
                 <h3 className="font-display font-bold text-xl text-brand-dark mb-1">Visit Shop</h3>
                 <p className="text-brand-muted text-sm mb-3">Near Haqbaho Chowk, Millat Road 140, Faisalabad</p>
                 <div className="flex items-center gap-1.5 text-xs text-brand-muted mt-2 pt-2 border-t border-gray-100">
                    <Clock size={14} />
                    <span>Mon-Sat: 11:00 AM – 10:00 PM</span>
                 </div>
               </div>
             </div>
             
             {/* Map Placeholder */}
             <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden mt-2 relative border border-brand-green/20">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13619.539824647986!2d73.1251326!3d31.4504107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI3JzAxLjUiTiA3M8KwMDgnMDYuMCJF!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen 
                 loading="lazy">
               </iframe>
             </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl border border-brand-green/10 shadow-lg">
            <h3 className="font-display font-bold text-2xl text-brand-dark mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-brand-dark mb-1">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-brand-green/20 rounded-md p-3 focus:ring-brand-gold focus:border-brand-gold transition-colors outline-none"
                  placeholder="Ali Khan"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-brand-dark mb-1">City</label>
                  <input 
                    type="text" 
                    id="city" 
                    name="city" 
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full border border-brand-green/20 rounded-md p-3 focus:ring-brand-gold focus:border-brand-gold transition-colors outline-none"
                    placeholder="Lahore"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-brand-dark mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    required 
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-brand-green/20 rounded-md p-3 focus:ring-brand-gold focus:border-brand-gold transition-colors outline-none"
                    placeholder="0300 1234567"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-brand-dark mb-1">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full border border-brand-green/20 rounded-md p-3 focus:ring-brand-gold focus:border-brand-gold transition-colors outline-none resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <Button type="submit" variant="whatsapp" className="w-full py-4 text-lg">
                <MessageCircle size={20} className="mr-2" />
                Send via WhatsApp
              </Button>
              <p className="text-xs text-center text-brand-muted mt-2">
                This will open WhatsApp with your details pre-filled.
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
