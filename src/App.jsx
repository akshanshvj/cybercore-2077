import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Stats from './components/Stats';
import Timeline from './components/Timeline';
import Showcase from './components/Showcase';
import Testimonials from './components/Testimonials';
import JoinEvolution from './components/JoinEvolution';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Global CSS Scanline scan overlay */}
      <div className="scanlines" />

      {/* Trailing Neon Cursor */}
      <CustomCursor />

      {/* Booting sequence loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main landing page content */}
      {!isLoading && (
        <div className="relative min-h-screen bg-cyber-black text-slate-100 overflow-x-hidden selection:bg-cyber-cyan selection:text-cyber-black">
          {/* Neural Canvas background */}
          <ParticleBackground />

          {/* Interactive Global HUD Accents */}
          <div className="fixed inset-0 cyber-grid opacity-10 pointer-events-none z-0" />
          
          <Navbar />

          <main className="relative z-10">
            <Hero />
            <About />
            <Features />
            <Stats />
            <Timeline />
            <Showcase />
            <Testimonials />
            <JoinEvolution />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}
