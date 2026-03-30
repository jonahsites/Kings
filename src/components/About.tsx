import React from 'react';
import { motion } from 'framer-motion';
import { Builder } from '@builder.io/react';

interface AboutProps {
  title?: string;
  content?: string;
  image1?: string;
  image2?: string;
}

export const About = ({
  title = "Meet the Kings",
  content = "The first day we met one another; we knew our lives would change forever. Together we both have worked in the beauty industry and creative designs as artists with a combined experience of over 20 years! Our motto at Kings Rising is 'You will arrive with a hug and you will leave with a hug.'",
  image1 = "https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/96512372-ed6c-4d79-ab51-e852bcf7b629/0I3A8569edit_pp_pp.jpeg?format=2500w",
  image2 = "https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/82b42a38-e57c-4ae1-b5b0-ae1f617710b3/0i3a8581+2.jpg?format=2500w"
}: AboutProps) => {
  return (
    <section id="kings" className="py-32 px-6 bg-brand-black relative overflow-hidden">
      {/* Decorative Text */}
      <div className="absolute top-0 right-0 text-[20vw] font-bold text-brand-purple/5 select-none pointer-events-none leading-none -translate-y-1/4">
        LEGACY
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-[4/5] rounded-3xl overflow-hidden relative z-10"
          >
            <img 
              src={image1} 
              alt="Derek McCance" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute -bottom-12 -right-12 w-2/3 aspect-[4/5] rounded-3xl overflow-hidden border-8 border-brand-black z-20 hidden md:block"
          >
            <img 
              src={image2} 
              alt="Bon’Sel Lightfoot McCance" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-brand-gold/30 z-0" />
        </div>

        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Visionaries</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8">{title}</h2>
            <div className="w-24 h-1 bg-brand-gold mb-12" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-brand-cream/70 text-lg font-light leading-relaxed"
          >
            <p>{content}</p>
            <p className="italic font-display text-brand-gold text-2xl">
              "You will arrive with a hug and you will leave with a hug."
            </p>
            <div className="pt-8">
              <div className="flex items-center space-x-6">
                <div>
                  <h4 className="text-brand-cream font-bold text-xl">Derek McCance</h4>
                  <p className="text-brand-gold text-sm uppercase tracking-widest">Owner & Master Artist</p>
                </div>
                <div className="w-px h-12 bg-brand-purple/30" />
                <div>
                  <h4 className="text-brand-cream font-bold text-xl">Bon’Sel Lightfoot McCance</h4>
                  <p className="text-brand-gold text-sm uppercase tracking-widest">Owner & Master Artist</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

Builder.registerComponent(About, {
  name: 'About',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'Meet the Kings' },
    { name: 'content', type: 'longText', defaultValue: "The first day we met one another; we knew our lives would change forever. Together we both have worked in the beauty industry and creative designs as artists with a combined experience of over 20 years! Our motto at Kings Rising is 'You will arrive with a hug and you will leave with a hug.'" },
    { name: 'image1', type: 'string', defaultValue: 'https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/96512372-ed6c-4d79-ab51-e852bcf7b629/0I3A8569edit_pp_pp.jpeg?format=2500w' },
    { name: 'image2', type: 'string', defaultValue: 'https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/82b42a38-e57c-4ae1-b5b0-ae1f617710b3/0i3a8581+2.jpg?format=2500w' },
  ],
});
