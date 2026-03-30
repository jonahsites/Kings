import React from 'react';
import { Hero } from './Hero';
import { Services } from './Services';
import { About } from './About';
import { Spa } from './Spa';
import { Florals } from './Florals';
import { Team } from './Team';

export const HomePage = () => {
  return (
    <main>
      <Hero />
      <div className="relative z-10 bg-brand-black">
        <Services />
        <About />
        <Spa />
        <Florals />
        <Team />
      </div>
    </main>
  );
};
