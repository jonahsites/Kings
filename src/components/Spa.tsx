import React from 'react';
import { motion } from 'framer-motion';
import { Builder } from '@builder.io/react';
import { Sparkles, Heart, Flower } from 'lucide-react';

interface SpaProps {
  title?: string;
  description?: string;
  image?: string;
}

export const Spa = ({
  title = "KRS Beauty Spa",
  description = "DMK Skin Care focuses on restoring skin health through a unique approach that emphasizes the importance of biological function. Our treatments include enzyme therapy to detoxify and promote renewal.",
  image = "https://images.unsplash.com/photo-1544161515-450a19d32201?q=80&w=2670&auto=format&fit=crop"
}: SpaProps) => {
  return (
    <section id="spa" className="py-32 px-6 bg-brand-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Holistic Wellness</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8">{title}</h2>
              <p className="text-brand-cream/60 text-lg font-light leading-relaxed">
                {description}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div 
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl bg-brand-purple/10 border border-brand-purple/20"
              >
                <Sparkles className="text-brand-gold mb-6 w-10 h-10" />
                <h4 className="text-xl font-bold mb-2">Enzyme Therapy</h4>
                <p className="text-sm text-brand-cream/50">Detoxify and rejuvenate your skin at a biological level.</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl bg-brand-purple/10 border border-brand-purple/20"
              >
                <Heart className="text-brand-gold mb-6 w-10 h-10" />
                <h4 className="text-xl font-bold mb-2">Massage Therapy</h4>
                <p className="text-sm text-brand-cream/50">Alleviate pain and promote deep relaxation.</p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="pt-8"
            >
              <a 
                href="/spa"
                className="inline-flex items-center space-x-3 text-brand-gold font-bold uppercase tracking-widest hover:translate-x-2 transition-transform"
              >
                <span>Explore Full Spa Menu</span>
                <div className="w-12 h-px bg-brand-gold" />
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="aspect-video rounded-[3rem] overflow-hidden shadow-2xl shadow-brand-purple/20"
            >
              <img 
                src={image} 
                alt="Spa Treatment" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-purple/20 mix-blend-overlay" />
            </motion.div>
            
            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 bg-brand-gold text-brand-black p-10 rounded-full flex flex-col items-center justify-center text-center hidden md:flex"
            >
              <span className="text-xs font-bold uppercase tracking-tighter">DMK Certified</span>
              <span className="text-2xl font-display font-bold italic">Therapists</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

Builder.registerComponent(Spa, {
  name: 'Spa',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'KRS Beauty Spa' },
    { name: 'description', type: 'longText', defaultValue: 'DMK Skin Care focuses on restoring skin health through a unique approach that emphasizes the importance of biological function. Our treatments include enzyme therapy to detoxify and promote renewal.' },
    { name: 'image', type: 'string', defaultValue: 'https://images.unsplash.com/photo-1544161515-450a19d32201?q=80&w=2670&auto=format&fit=crop' },
  ],
});
