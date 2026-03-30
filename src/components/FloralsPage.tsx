import React from 'react';
import { motion } from 'framer-motion';
import { Builder } from '@builder.io/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Flower, Sparkles, Layout, Calendar, Heart, Users } from 'lucide-react';

export const FloralsPage = () => {
  return (
    <div className="bg-brand-black min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=2680&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-40 grayscale"
            alt="Florals Hero"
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
            Bespoke Event Design
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-9xl font-bold tracking-tighter"
          >
            FLORALS & DECOR
          </motion.h1>
        </div>
      </section>

      {/* Floral Arrangements */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Floral Arrangements</h2>
            <div className="w-20 h-1 bg-brand-gold" />
            <p className="text-brand-cream/70 text-lg leading-relaxed font-light">
              Creating an unforgettable event or wedding requires attention to detail, and the choice of florals and decor plays a significant role in setting the tone. Luxury florals elevate the visual appeal, transforming spaces into enchanting experiences that reflect personal style and sophistication.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-brand-purple/10 border border-brand-purple/20">
              <Flower className="text-brand-gold mb-6 w-10 h-10" />
              <h4 className="text-xl font-bold mb-2">Signature Installations</h4>
              <p className="text-sm text-brand-cream/50">Large-scale floral installations, such as ceiling drapes or wall backdrops, serve as stunning focal points.</p>
            </div>
            <div className="p-8 rounded-3xl bg-brand-purple/10 border border-brand-purple/20">
              <Sparkles className="text-brand-gold mb-6 w-10 h-10" />
              <h4 className="text-xl font-bold mb-2">Bouquets & Centerpieces</h4>
              <p className="text-sm text-brand-cream/50">Custom bridal bouquets showcasing seasonal blooms, exotic flowers, and lush foliage.</p>
            </div>
            <div className="p-8 rounded-3xl bg-brand-purple/10 border border-brand-purple/20">
              <Calendar className="text-brand-gold mb-6 w-10 h-10" />
              <h4 className="text-xl font-bold mb-2">Seasonal Design</h4>
              <p className="text-sm text-brand-cream/50">Incorporating seasonal flowers to tell a story tied to the time of year.</p>
            </div>
          </div>
        </div>

        {/* High-End Decor Elements */}
        <div className="space-y-20">
          <div className="text-center">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">High-End Decor</h2>
            <p className="text-brand-cream/60 text-xl font-light max-w-2xl mx-auto">
              Luxury florals and high-end decor work together to create an immersive environment that leaves a lasting impression.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Luxury Fabrics", desc: "Silk, velvet, and satin to elevate table settings and drapery.", icon: Layout },
              { title: "Elegant Settings", desc: "Fine china, crystal glassware, and polished silverware.", icon: Heart },
              { title: "Lighting Design", desc: "Warm candlelight, dramatic uplighting, and sparkling fairy lights.", icon: Sparkles },
              { title: "Styled Lounges", desc: "Plush seating and decorative accents for comfortable relaxation.", icon: Users },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2rem] bg-brand-purple/5 border border-white/5 text-center group hover:bg-brand-purple/10 transition-colors"
              >
                <item.icon className="w-12 h-12 text-brand-gold mx-auto mb-8 group-hover:scale-110 transition-transform" />
                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                <p className="text-brand-cream/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Day of Coordinator */}
      <section className="py-32 bg-brand-purple/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Event Management</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8">Day of Coordinator</h2>
              <p className="text-brand-cream/60 text-lg font-light leading-relaxed">
                A coordinator ensures project or event elements come together smoothly by organizing schedules, managing resources, and facilitating team communication.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Project Plans & Timelines",
                "Meeting Coordination",
                "Budget & Resource Management",
                "Vendor & Client Liaison",
                "Progress Tracking",
                "Policy Compliance",
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-brand-cream/80">
                  <div className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-brand-gold/10 rounded-[4rem] blur-3xl" />
            <div className="relative z-10 p-12 rounded-[3rem] bg-brand-black border border-brand-gold/20 text-center space-y-8">
              <h3 className="text-3xl font-bold">Ready to Start Planning?</h3>
              <p className="text-brand-cream/50">Effective coordinators have strong organizational skills, attention to detail, and excellent communication abilities.</p>
              <button className="w-full bg-brand-gold text-brand-black py-6 rounded-2xl font-bold uppercase tracking-widest hover:scale-[1.02] transition-transform">
                Book Consultation
              </button>
              <p className="text-[10px] text-brand-cream/30 uppercase tracking-widest">
                *Prices are susceptible to modifications in accordance with the level of customization requested.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

Builder.registerComponent(FloralsPage, {
  name: 'FloralsPage',
});
