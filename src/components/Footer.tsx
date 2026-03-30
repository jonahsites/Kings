import React from 'react';
import { motion } from 'framer-motion';
import { Builder } from '@builder.io/react';
import { Instagram, Facebook, MapPin, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-black border-t border-brand-purple/20 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
        <div className="md:col-span-2 space-y-8">
          <h2 className="text-4xl font-bold tracking-tighter text-brand-gold">KINGS RISING</h2>
          <p className="text-brand-cream/50 max-w-sm font-light leading-relaxed">
            A sanctuary for those who need a little extra love and understanding. We strive for our clients to feel special, important, and heard.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-brand-cream/50 hover:text-brand-gold transition-colors"><Instagram /></a>
            <a href="#" className="text-brand-cream/50 hover:text-brand-gold transition-colors"><Facebook /></a>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-brand-gold uppercase tracking-widest text-sm font-bold">Location</h4>
          <div className="flex items-start space-x-4 text-brand-cream/50">
            <MapPin className="w-5 h-5 shrink-0" />
            <p>109 Brown Way,<br />Carnegie, PA 15106</p>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-brand-gold uppercase tracking-widest text-sm font-bold">Contact</h4>
          <div className="flex items-center space-x-4 text-brand-cream/50">
            <Phone className="w-5 h-5 shrink-0" />
            <p>412.918.0825</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-xs text-brand-cream/30 uppercase tracking-widest">
          © 2026 Kings Rising Creations. All Rights Reserved.
        </p>
        <div className="flex space-x-8 text-xs text-brand-cream/30 uppercase tracking-widest">
          <a href="#" className="hover:text-brand-gold">Privacy Policy</a>
          <a href="#" className="hover:text-brand-gold">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

Builder.registerComponent(Footer, {
  name: 'Footer',
});
