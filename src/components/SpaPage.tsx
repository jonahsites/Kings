import React from 'react';
import { motion } from 'framer-motion';
import { Builder } from '@builder.io/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Sparkles, Heart, Clock, DollarSign, PlusCircle } from 'lucide-react';

export const SpaPage = () => {
  const massages = [
    { name: "Swedish Massage", desc: "Light / Medium / Firm", prices: ["30 Min. - $69 / $59 member", "60 Min. - $119 / $99 member", "90 Min. - $149 / $129 member"] },
    { name: "Deep Tissue", desc: "Intense pressure for muscle relief", prices: ["30 Min. - $79 / $69 member", "60 Min. - $139 / $119 member", "90 Min. - $169 / $149 member"] },
    { name: "Couples Massages", desc: "Shared relaxation experience", prices: ["60 Min. - $249 / $219 member", "90 Min. - $299 / $269 member"] },
    { name: "Bamboo Massages", desc: "Unique pressure technique", prices: ["60 Min. - $249 / $219 member", "90 Min. - $299 / $269 member"] },
  ];

  const bodyScrubs = [
    { name: "Hand and Foot Scrub", price: "30 Min - $79" },
    { name: "Back Scrub", price: "30 Min - $79" },
    { name: "Body Scrub", price: "60 Min - $129" },
  ];

  const others = [
    { name: "Stretch", price: "30 Min. - $69 / $59 member" },
    { name: "Cryotherapy", price: "30 Min. - $69 / $59 member" },
  ];

  return (
    <div className="bg-brand-black min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544161515-450a19d32201?q=80&w=2670&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-40 grayscale"
            alt="Spa Hero"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/20 via-brand-black/60 to-brand-black" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-gold uppercase tracking-[0.4em] text-sm mb-4 block"
          >
            Holistic Wellness & Skincare
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-9xl font-bold tracking-tighter"
          >
            KRS BEAUTY SPA
          </motion.h1>
        </div>
      </section>

      {/* DMK Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Full Body & Facial Skincare</h2>
            <div className="w-20 h-1 bg-brand-gold" />
            <p className="text-brand-cream/70 text-lg leading-relaxed font-light">
              DMK Skin Care, also known as Danné Montague-King Skin Care, focuses on restoring skin health through a unique approach that emphasizes the importance of biological function. Founded by Danné Montague-King, this skincare line integrates both medical and cosmetic principles.
            </p>
            <p className="text-brand-cream/70 text-lg leading-relaxed font-light">
              The philosophy behind DMK is based on the concept that the skin can be trained to function optimally, promoting rejuvenation and overall skin health. DMK offers a variety of products designed for different skin types and concerns, including acne, pigmentation, aging, and rosacea.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-purple/10 p-12 rounded-[3rem] border border-brand-purple/20"
          >
            <h3 className="text-2xl font-bold mb-6 text-brand-gold">Key Components</h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <Sparkles className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                <p className="text-brand-cream/60">Enzyme therapy utilizes specific enzymes to detoxify the skin and promote renewal.</p>
              </li>
              <li className="flex items-start space-x-4">
                <Sparkles className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                <p className="text-brand-cream/60">Science-backed solutions formulated with high-quality ingredients aimed at enhancing skin function.</p>
              </li>
              <li className="flex items-start space-x-4">
                <Sparkles className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
                <p className="text-brand-cream/60">Customized treatment plans and ongoing support for clients seeking to improve their skin condition.</p>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Massage Services Intro */}
      <section className="py-24 bg-brand-purple/5">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <Heart className="w-12 h-12 text-brand-gold mx-auto opacity-50" />
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Massage Services</h2>
          <p className="text-brand-cream/60 text-xl font-light leading-relaxed">
            At KRS Beauty Spa, we offer massage services focused on your well-being. We specialize in relaxation, rehabilitation, and holistic wellness, providing a personalized experience for each client.
          </p>
        </div>
      </section>

      {/* Spa Menu */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Menu</span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Spa Offerings</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Massages */}
          <div className="space-y-12">
            <h3 className="text-3xl font-bold border-b border-brand-gold/20 pb-4">Massages</h3>
            {massages.map((m) => (
              <div key={m.name} className="space-y-4">
                <div className="flex justify-between items-end">
                  <h4 className="text-2xl font-bold text-brand-gold">{m.name}</h4>
                  <span className="text-xs text-brand-cream/40 uppercase tracking-widest">{m.desc}</span>
                </div>
                <div className="space-y-2">
                  {m.prices.map((p, i) => (
                    <div key={i} className="flex justify-between text-brand-cream/70 font-light">
                      <span>{p.split(' - ')[0]}</span>
                      <span className="text-brand-gold font-medium">{p.split(' - ')[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Body Scrubs & Others */}
          <div className="space-y-12">
            <div>
              <h3 className="text-3xl font-bold border-b border-brand-gold/20 pb-4 mb-8">Body Scrubs</h3>
              <div className="space-y-6">
                {bodyScrubs.map((s) => (
                  <div key={s.name} className="flex justify-between items-center group">
                    <span className="text-xl font-medium text-brand-cream/80 group-hover:text-brand-gold transition-colors">{s.name}</span>
                    <span className="text-brand-gold font-bold">{s.price.split(' - ')[1]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold border-b border-brand-gold/20 pb-4 mb-8">Specialized</h3>
              <div className="space-y-6">
                {others.map((o) => (
                  <div key={o.name} className="flex justify-between items-center group">
                    <span className="text-xl font-medium text-brand-cream/80 group-hover:text-brand-gold transition-colors">{o.name}</span>
                    <span className="text-brand-gold font-bold">{o.price.split(' - ')[1]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Ons */}
            <div className="bg-brand-purple/10 p-8 rounded-3xl border border-brand-purple/20">
              <h3 className="text-2xl font-bold mb-6 flex items-center space-x-3">
                <PlusCircle className="text-brand-gold" />
                <span>Enhancements</span>
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-bold">Hot or Cold Stone</span>
                  <span className="text-brand-gold">$20</span>
                </div>
                <p className="text-xs text-brand-cream/40 mb-4">60 and 90 min sessions only!</p>
                <div className="flex justify-between">
                  <span>Aromatherapy</span>
                  <span className="text-brand-gold">$10 / Free for Members</span>
                </div>
                <div className="flex justify-between">
                  <span>CBD</span>
                  <span className="text-brand-gold">$15</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 text-center">
          <button className="bg-brand-gold text-brand-black px-16 py-6 rounded-full text-lg font-bold uppercase tracking-[0.2em] hover:scale-105 transition-transform">
            Book Your Escape
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

Builder.registerComponent(SpaPage, {
  name: 'SpaPage',
});
