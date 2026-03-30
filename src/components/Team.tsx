import React from 'react';
import { motion } from 'framer-motion';
import { Builder } from '@builder.io/react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

interface TeamProps {
  title?: string;
  members?: TeamMember[];
}

export const Team = ({
  title = "Our Royal Court",
  members = [
    { 
      name: "Molly", 
      role: "Spa Manager & Lead Esthetician", 
      bio: "Paramedical level DMK Therapist with 5 years of experience. Passionate about skincare science and violin performance.",
      image: "https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/2fe9b6b3-fe53-41d4-b4b8-d9e2a6849eed/_BLM7845.JPG?format=2500w" 
    },
    { 
      name: "Madison", 
      role: "Esthetician", 
      bio: "Dedicated to helping clients feel confident and beautiful. An artsy soul who enjoys reading and sewing.",
      image: "https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/e960d74d-007b-4dd8-9871-350d1a6c1ac9/_BLM7828.JPG?format=2500w" 
    },
    { 
      name: "Carmen", 
      role: "Social Media Coordinator", 
      bio: "Creative storyteller with 6 years of experience. Loves the National Aviary and making our community a place of love.",
      image: "https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/6786f0d7-bbf5-400c-844c-cf03647bd273/_BLM7836.JPG?format=2500w" 
    },
  ]
}: TeamProps) => {
  return (
    <section id="team" className="py-32 px-6 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Experts</span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">{title}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {members.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-8">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h3 className="text-3xl font-bold mb-2 group-hover:text-brand-gold transition-colors">{member.name}</h3>
              <p className="text-brand-gold text-sm uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-brand-cream/50 font-light leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

Builder.registerComponent(Team, {
  name: 'Team',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'Our Royal Court' },
    { 
      name: 'members', 
      type: 'list', 
      subFields: [
        { name: 'name', type: 'string' },
        { name: 'role', type: 'string' },
        { name: 'bio', type: 'longText' },
        { name: 'image', type: 'string' }
      ],
      defaultValue: [
        { name: "Molly", role: "Spa Manager & Lead Esthetician", bio: "Paramedical level DMK Therapist with 5 years of experience.", image: "https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/2fe9b6b3-fe53-41d4-b4b8-d9e2a6849eed/_BLM7845.JPG?format=2500w" },
        { name: "Madison", role: "Esthetician", bio: "Dedicated to helping clients feel confident and beautiful.", image: "https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/e960d74d-007b-4dd8-9871-350d1a6c1ac9/_BLM7828.JPG?format=2500w" },
        { name: "Carmen", role: "Social Media Coordinator", bio: "Creative storyteller with 6 years of experience.", image: "https://images.squarespace-cdn.com/content/v1/6307a64e2e1c006911ec4a0b/6786f0d7-bbf5-400c-844c-cf03647bd273/_BLM7836.JPG?format=2500w" },
      ]
    },
  ],
});
