import React from 'react';
import { motion } from 'framer-motion';
import { Builder } from '@builder.io/react';
import { Flower } from 'lucide-react';

interface FloralsProps {
  title?: string;
  description?: string;
  image?: string;
}

export const Florals = ({
  title = "Florals & Decor by Derek",
  description = "Creating an unforgettable event requires attention to detail. Luxury florals elevate the visual appeal, transforming spaces into enchanting experiences that reflect personal style and sophistication.",
  image = "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=2680&auto=format&fit=crop"
}: FloralsProps) => {
  return (
    <section id="florals" className="py-32 px-6 bg-brand-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <Flower className="w-16 h-16 text-brand-gold opacity-30" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-bold tracking-tighter mb-8"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl text-brand-cream/60 text-lg font-light"
          >
            {description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="border-l-2 border-brand-gold pl-8 py-4">
              <h4 className="text-2xl font-bold mb-2">Signature Installations</h4>
              <p className="text-brand-cream/50">Large-scale ceiling drapes and wall backdrops that serve as stunning focal points.</p>
            </div>
            <div className="border-l-2 border-brand-purple/30 pl-8 py-4">
              <h4 className="text-2xl font-bold mb-2">Bespoke Bouquets</h4>
              <p className="text-brand-cream/50">Custom bridal arrangements showcasing seasonal blooms and exotic foliage.</p>
            </div>
            <div className="border-l-2 border-brand-purple/30 pl-8 py-4">
              <h4 className="text-2xl font-bold mb-2">Luxury Decor</h4>
              <p className="text-brand-cream/50">Rich fabrics, elegant table settings, and professional lighting design.</p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="pt-8"
            >
              <a 
                href="/florals"
                className="inline-flex items-center space-x-3 text-brand-gold font-bold uppercase tracking-widest hover:translate-x-2 transition-transform"
              >
                <span>View Floral Collections</span>
                <div className="w-12 h-px bg-brand-gold" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-brand-gold/10 rounded-[4rem] blur-3xl group-hover:bg-brand-gold/20 transition-all duration-700" />
            <img 
              src={image} 
              alt="Floral Design" 
              className="relative z-10 w-full aspect-square object-cover rounded-[3rem] grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

Builder.registerComponent(Florals, {
  name: 'Florals',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'Florals & Decor by Derek' },
    { name: 'description', type: 'longText', defaultValue: 'Creating an unforgettable event requires attention to detail. Luxury florals elevate the visual appeal, transforming spaces into enchanting experiences that reflect personal style and sophistication.' },
    { name: 'image', type: 'string', defaultValue: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=2680&auto=format&fit=crop' },
  ],
});
