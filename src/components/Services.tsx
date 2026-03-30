import React from 'react';
import { motion } from 'framer-motion';
import { Builder } from '@builder.io/react';
import { cn } from '@/src/lib/utils';

interface ServiceItem {
  title: string;
  price: string;
  description?: string;
  image: string;
}

interface ServicesProps {
  title?: string;
  services?: ServiceItem[];
}

export const Services = ({
  title = "The Royal Services",
  services = [
    { title: "Women’s Hair Cut", price: "$65.00", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2669&auto=format&fit=crop" },
    { title: "Balayage / Highlights", price: "$300.00", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop" },
    { title: "Vivid & Fashion Color", price: "$175.00", image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=2574&auto=format&fit=crop" },
    { title: "Brazilian Blowout", price: "$300.00", image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=2670&auto=format&fit=crop" },
    { title: "Barbering", price: "$35.00", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2670&auto=format&fit=crop" },
    { title: "Extensions", price: "$90.00", image: "https://images.unsplash.com/photo-1634449507606-570493e98f0f?q=80&w=2670&auto=format&fit=crop" },
  ]
}: ServicesProps) => {
  return (
    <section id="salon" className="py-32 px-6 bg-brand-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 space-y-8 md:space-y-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Expertise</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">{title}</h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-md text-brand-cream/60 font-light leading-relaxed"
          >
            Expert color, styling, and healthy hair. Our team of innovative stylists brings masterpieces to life, ensuring you leave feeling like royalty.
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl bg-brand-purple/5 border border-white/5",
                i % 3 === 0 ? "md:col-span-8 h-[400px]" : "md:col-span-4 h-[400px]",
                i === 1 ? "md:mt-12" : ""
              )}
            >
              <div className="absolute inset-0 z-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
              </div>

              <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                <motion.span 
                  className="text-brand-gold font-display italic text-lg mb-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                >
                  Starting at {service.price}
                </motion.span>
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 group-hover:text-brand-gold transition-colors duration-500">
                  {service.title}
                </h3>
                <div className="w-0 group-hover:w-full h-px bg-brand-gold transition-all duration-700 ease-out" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

Builder.registerComponent(Services, {
  name: 'Services',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'The Royal Services' },
    { 
      name: 'services', 
      type: 'list', 
      subFields: [
        { name: 'title', type: 'string' },
        { name: 'price', type: 'string' },
        { name: 'image', type: 'string' }
      ],
      defaultValue: [
        { title: "Women’s Hair Cut", price: "$65.00", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2669&auto=format&fit=crop" },
        { title: "Balayage / Highlights", price: "$300.00", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop" },
        { title: "Vivid & Fashion Color", price: "$175.00", image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=2574&auto=format&fit=crop" },
        { title: "Brazilian Blowout", price: "$300.00", image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=2670&auto=format&fit=crop" },
        { title: "Barbering", price: "$35.00", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2670&auto=format&fit=crop" },
        { title: "Extensions", price: "$90.00", image: "https://images.unsplash.com/photo-1634449507606-570493e98f0f?q=80&w=2670&auto=format&fit=crop" },
      ]
    },
  ],
});
