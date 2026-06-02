import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Cpu, ChevronRight } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden z-10"
    >
      {/* HUD Diagonal Lines / Brackets */}
      <div className="absolute top-28 left-6 md:left-12 hidden lg:flex flex-col text-[10px] text-zinc-500 font-mono space-y-1">
        <span>[SYS_LOC: PROTOTYPE_DECK_4]</span>
        <span>[ANGLE: 45.22.9]</span>
        <div className="w-16 h-[1px] bg-cyber-cyan/30 mt-1" />
      </div>

      <div className="absolute top-28 right-6 md:right-12 hidden lg:flex flex-col items-end text-[10px] text-zinc-500 font-mono space-y-1">
        <span>[NET_LATENCY: 1.04MS]</span>
        <span>[ENCRYPTION_PASS: CLEAR]</span>
        <div className="w-16 h-[1px] bg-cyber-purple/30 mt-1" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left column: Headings and copy */}
        <div className="lg:col-span-7 flex flex-col text-left space-y-6 md:space-y-8">
          
          {/* Tagline / System Status */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-xs md:text-sm font-share-tech tracking-[0.25em] text-cyber-cyan"
          >
            <Terminal className="w-4 h-4 text-cyber-cyan animate-pulse" />
            <span>&lt; COGNITIVE_TRANSCENDENCE_INITIATED &gt;</span>
          </motion.div>

          {/* Main Title with Cyber Glitch Effect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-2"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-orbitron font-black text-white leading-none tracking-tight uppercase">
              THE FUTURE IS <br />
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple pr-4">
                NO LONGER HUMAN
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed font-inter"
          >
            Experience the next evolution of intelligence, cybernetics, and human enhancement. 
            Calibrate your neural patterns and merge with the global processing lattice.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-2 font-share-tech"
          >
            {/* Primary button with clip-path and hover border glow */}
            <button
              onClick={() => handleScrollTo('about')}
              className="group relative px-8 py-4 bg-cyber-cyan hover:bg-cyber-purple text-cyber-black hover:text-white font-bold tracking-widest uppercase transition-all duration-300 shadow-glow-cyan hover:shadow-glow-purple cyber-button-clip flex items-center gap-2 cursor-pointer"
            >
              <span>ENTER THE FUTURE</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Secondary button */}
            <button
              onClick={() => handleScrollTo('features')}
              className="px-8 py-4 bg-transparent border border-cyber-cyan/30 hover:border-cyber-cyan text-white hover:text-cyber-cyan font-bold tracking-widest uppercase transition-all duration-300 hover:bg-cyber-cyan/5 cyber-button-clip-reverse cursor-pointer"
            >
              LEARN MORE
            </button>
          </motion.div>

          {/* HUD Tech Metrics Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-3 gap-4 border-t border-zinc-900 pt-8 font-share-tech text-xs"
          >
            <div className="flex flex-col">
              <span className="text-zinc-500 uppercase tracking-widest mb-1">PROSTHETIC_RATE</span>
              <span className="text-white font-orbitron font-bold text-base md:text-lg text-glow-cyan">87.4%</span>
            </div>
            <div className="flex flex-col">
              <span className="text-zinc-500 uppercase tracking-widest mb-1">GRID_INTEGRITY</span>
              <span className="text-white font-orbitron font-bold text-base md:text-lg text-glow-purple">99.98%</span>
            </div>
            <div className="flex flex-col">
              <span className="text-zinc-500 uppercase tracking-widest mb-1">HOST_INTERFACE</span>
              <span className="text-cyber-cyan font-bold text-base md:text-lg">SECURE-6B</span>
            </div>
          </motion.div>
        </div>

        {/* Right column: Interactive Cyborg / HUD Mockup */}
        <div className="lg:col-span-5 relative flex justify-center items-center h-full min-h-[350px] md:min-h-[450px]">
          
          {/* Animated Glow Rings around image */}
          <div className="absolute w-[80%] h-[80%] rounded-full border border-cyber-cyan/15 animate-[spin_40s_linear_infinite]" />
          <div className="absolute w-[90%] h-[90%] rounded-full border border-dashed border-cyber-purple/10 animate-[spin_60s_linear_infinite_reverse]" />
          <div className="absolute w-[60%] h-[60%] rounded-full bg-cyber-blue/10 filter blur-[80px]" />
          
          {/* HUD corners */}
          <div className="absolute inset-0 border border-zinc-900/50 pointer-events-none rounded-xl">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyber-cyan/40" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyber-cyan/40" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyber-cyan/40" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyber-cyan/40" />
          </div>

          {/* Cyborg Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="w-full max-w-[380px] md:max-w-[420px] aspect-square rounded-lg overflow-hidden border border-cyber-cyan/20 bg-cyber-black/40 backdrop-blur-sm relative shadow-[0_0_50px_rgba(0,240,255,0.08)]"
          >
            <img 
              src="/cyborg_hero.png" 
              alt="Cybernetic Human Evolution Profile" 
              className="w-full h-full object-cover filter brightness-95 contrast-105"
            />
            {/* Visual Scanline Grid */}
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-black/90 via-transparent to-transparent pointer-events-none" />
            
            {/* Dynamic UI Label */}
            <div className="absolute bottom-4 left-4 right-4 bg-cyber-black/85 backdrop-blur-md border border-zinc-800 p-3 font-share-tech text-xs rounded-sm">
              <div className="flex justify-between items-center mb-1">
                <span className="text-cyber-cyan">MODEL_ID: CC-2077</span>
                <span className="text-cyber-purple font-mono">SYS: OK</span>
              </div>
              <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                <motion.div 
                  className="bg-cyber-cyan h-full"
                  animate={{ width: ['10%', '90%', '70%', '100%'] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
