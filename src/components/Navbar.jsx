import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu, Terminal } from 'lucide-react';

const NAV_LINKS = [
  { name: 'SYSTEM', href: '#hero' },
  { name: 'EVOLUTION', href: '#about' },
  { name: 'AUGMENTS', href: '#features' },
  { name: 'TIMELINE', href: '#timeline' },
  { name: 'SHOWCASE', href: '#showcase' },
  { name: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('SYSTEM');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section tracker
      const sections = NAV_LINKS.map(link => {
        const id = link.href.substring(1);
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          return {
            name: link.name,
            top: rect.top + window.scrollY - 150,
            bottom: rect.bottom + window.scrollY - 150,
          };
        }
        return null;
      }).filter(Boolean);

      const scrollPos = window.scrollY;
      const current = sections.find(
        section => scrollPos >= section.top && scrollPos < section.bottom
      );
      if (current) {
        setActiveSection(current.name);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href, name) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(name);
      setIsOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 font-share-tech select-none ${
          scrolled 
            ? 'bg-cyber-black/85 backdrop-blur-md border-b border-cyber-cyan/15 py-3 shadow-[0_4px_30px_rgba(0,240,255,0.03)]' 
            : 'bg-transparent py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo / Branding */}
            <a 
              href="#hero" 
              onClick={(e) => handleLinkClick(e, '#hero', 'SYSTEM')}
              className="flex items-center gap-2 text-cyber-cyan group"
            >
              <Cpu className="w-6 h-6 text-cyber-cyan group-hover:rotate-90 transition-transform duration-300 filter drop-shadow-[0_0_3px_#00f0ff]" />
              <span className="font-orbitron font-black tracking-widest text-lg text-white group-hover:text-cyber-cyan transition-colors duration-300">
                CYBER<span className="text-cyber-cyan text-glow-cyan">CORE</span>
                <span className="text-xs text-cyber-purple font-mono ml-1 font-normal tracking-normal">[2077]</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.name)}
                  className={`relative px-3 py-1.5 text-sm tracking-widest hover:text-cyber-cyan transition-colors duration-300 ${
                    activeSection === link.name ? 'text-cyber-cyan' : 'text-zinc-400'
                  }`}
                >
                  {link.name}
                  {activeSection === link.name && (
                    <motion.span 
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-cyber-cyan shadow-glow-cyan" 
                      layoutId="activeNavLine"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Systems Status Indicator (CTA) */}
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 bg-zinc-950/80 px-3 py-1.5 border border-zinc-900 rounded-sm">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                <span className="font-mono text-[10px] tracking-wider text-emerald-400">NET_STATUS: ACTIVE</span>
              </div>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact', 'CONTACT')}
                className="relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-xs font-bold text-white rounded-sm group bg-gradient-to-br from-cyber-cyan to-cyber-purple group-hover:from-cyber-cyan group-hover:to-cyber-purple hover:text-white dark:text-white focus:ring-2 focus:outline-none focus:ring-cyber-cyan/30"
              >
                <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-cyber-black rounded-sm group-hover:bg-opacity-0 tracking-widest">
                  ACCESS PORTAL
                </span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-zinc-400 hover:text-cyber-cyan p-2 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-cyber-black/95 backdrop-blur-lg flex flex-col justify-center items-center md:hidden font-share-tech"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
            <div className="flex flex-col space-y-6 text-center z-10">
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.name)}
                  className={`text-2xl tracking-widest hover:text-cyber-cyan transition-colors ${
                    activeSection === link.name 
                      ? 'text-cyber-cyan text-glow-cyan font-bold' 
                      : 'text-zinc-400'
                  }`}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  &lt; {link.name} &gt;
                </motion.a>
              ))}

              <div className="pt-8">
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact', 'CONTACT')}
                  className="px-8 py-3 bg-cyber-cyan text-cyber-black font-bold font-orbitron tracking-widest hover:bg-cyber-purple hover:text-white transition-all duration-300 shadow-glow-cyan cyber-button-clip inline-block"
                >
                  ENTER THE FUTURE
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
