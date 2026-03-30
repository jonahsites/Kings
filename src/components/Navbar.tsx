import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Builder } from '@builder.io/react';
import { cn } from '@/src/lib/utils';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

interface NavbarProps {
  logo?: string;
  links?: NavItem[];
}

export const Navbar = ({
  logo = "KINGS RISING",
  links = [
    { label: 'Salon', href: '/#salon' },
    { label: 'Spa', href: '/spa' },
    { label: 'Florals', href: '/florals' },
    { label: 'Meet the Kings', href: '/#kings' },
    { label: 'Team', href: '/#team' },
  ]
}: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('/#') && location.pathname === '/') {
      const id = href.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4 md:px-12 md:py-6",
        isScrolled || location.pathname !== '/' ? "bg-brand-black/80 backdrop-blur-xl py-4" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link 
          to="/"
          className="text-2xl font-display font-bold tracking-tighter text-brand-gold"
        >
          {logo}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link, i) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-sm uppercase tracking-widest font-medium hover:text-brand-gold transition-colors"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-gold text-brand-black px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
          >
            Book Now
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-cream"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-black border-t border-brand-purple/20 p-6 flex flex-col space-y-4 md:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-lg font-display tracking-wide hover:text-brand-gold"
              >
                {link.label}
              </Link>
            ))}
            <button className="bg-brand-gold text-brand-black w-full py-3 rounded-xl font-bold uppercase tracking-widest">
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

Builder.registerComponent(Navbar, {
  name: 'Navbar',
  inputs: [
    { name: 'logo', type: 'string', defaultValue: 'KINGS RISING' },
    { 
      name: 'links', 
      type: 'list', 
      subFields: [
        { name: 'label', type: 'string' },
        { name: 'href', type: 'string' }
      ],
      defaultValue: [
        { label: 'Salon', href: '#salon' },
        { label: 'Spa', href: '#spa' },
        { label: 'Florals', href: '#florals' },
        { label: 'Meet the Kings', href: '#kings' },
        { label: 'Team', href: '#team' },
      ]
    },
  ],
});
