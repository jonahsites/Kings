import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Builder } from '@builder.io/react';

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  backgroundImage?: string;
}

export const Hero = ({
  title = "KINGS RISING",
  subtitle = "The home of expert color, styling, and healthy hair.",
  ctaText = "Experience the Royal Court",
  backgroundImage = "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop"
}: HeroProps) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Layer */}
      <motion.div 
        style={{ y: y1, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 via-brand-black/60 to-brand-black z-10" />
        <img 
          src={backgroundImage} 
          alt="Luxury Salon" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Content Layer */}
      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ opacity }}
        >
          <motion.span 
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="block text-brand-gold font-medium uppercase tracking-[0.2em] mb-6 text-sm md:text-base"
          >
            Welcome to the Masterpiece
          </motion.span>
          
          <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-none mb-8">
            {title.split('').map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.05 }}
                className={char === ' ' ? 'mr-4' : 'inline-block'}
              >
                {char}
              </motion.span>
            ))}
          </h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-lg md:text-2xl font-light text-brand-cream/80 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <button className="group relative px-12 py-5 overflow-hidden rounded-full bg-transparent border border-brand-gold/30 transition-all hover:border-brand-gold">
              <div className="absolute inset-0 bg-brand-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]" />
              <span className="relative z-10 text-brand-gold group-hover:text-brand-black font-bold uppercase tracking-widest text-sm">
                {ctaText}
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gold/50">Scroll to Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
};

Builder.registerComponent(Hero, {
  name: 'Hero',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'KINGS RISING' },
    { name: 'subtitle', type: 'string', defaultValue: 'The home of expert color, styling, and healthy hair.' },
    { name: 'ctaText', type: 'string', defaultValue: 'Experience the Royal Court' },
    { name: 'backgroundImage', type: 'string', defaultValue: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop' },
  ],
});
