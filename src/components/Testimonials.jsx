import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Terminal } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Dr. Aris Thorne',
    role: 'CHIEF OF CYBERNETIC AUGMENTATION',
    affiliation: 'NEO-SEOUL RESEARCH CENTER',
    quote: "We are no longer bound by DNA. The bio-silicon interface has reached total biological homeostasis. Synthesizing cognitive enhancements for millions of nodes has proven that evolution is an engineering problem.",
    log: 'LOG_ID: ATHORNE_9022'
  },
  {
    name: 'Elena Rostova',
    role: 'NEURAL INTERFACE LEAD',
    affiliation: 'EURO-GRID LATTICE SYSTEMS',
    quote: "Integrating a companion AI co-processor directly into the neural cortex has quadrupled our team's research speed. Thoughts translate directly to terminal operations. Direct synapse coding is no longer science fiction.",
    log: 'LOG_ID: EROSTOVA_1104'
  },
  {
    name: 'Jaxson Vance',
    role: 'CHIEF PROSTHETICS ARCHITECT',
    affiliation: 'CYBERCORE MOTOR INDUSTRIES',
    quote: "The titanium-fiber cybernetic limbs respond to biological motor intentions with sub-nanosecond latency. Our patients report that the synthetic limbs feel more organic and responsive than the limbs they replaced.",
    log: 'LOG_ID: JVANCE_4490'
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  return (
    <section 
      id="testimonials" 
      className="relative py-24 px-4 md:px-8 border-t border-zinc-950 bg-cyber-black overflow-hidden z-10"
    >
      <div className="absolute inset-0 cyber-grid-dense opacity-5 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="font-share-tech text-xs tracking-[0.25em] text-cyber-cyan uppercase block">
            // TRANS-HUMAN_TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
            TRANSCENDENCE REPORTS
          </h2>
          <p className="text-zinc-500 font-share-tech text-xs max-w-xl mx-auto uppercase">
            VERIFIED NEURAL INTEGRATION LOGS FROM CYBERNETIC ARCHITECTS
          </p>
          <div className="w-24 h-1 bg-cyber-cyan mx-auto mt-2 shadow-glow-cyan" />
        </div>

        {/* Testimonial slider console */}
        <div className="glass-panel p-6 md:p-12 rounded-sm border border-zinc-900 relative font-share-tech text-left">
          
          {/* Tech overlay decorations */}
          <div className="absolute top-3 left-4 text-[10px] text-zinc-600 flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-cyber-cyan animate-pulse" />
            <span>DECRYPTED_TESTIMONIAL_LOG_{activeIndex + 1}</span>
          </div>

          <div className="absolute top-3 right-4 text-[10px] text-zinc-600 font-mono">
            {TESTIMONIALS[activeIndex].log}
          </div>

          {/* Large Quote Mark */}
          <div className="absolute top-10 right-10 text-cyber-cyan/5 pointer-events-none">
            <Quote className="w-40 h-40 transform rotate-180" />
          </div>

          <div className="min-h-[220px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="mt-6 md:mt-4"
              >
                {/* Text quote */}
                <p className="text-white text-base md:text-xl font-inter italic leading-relaxed mb-8 relative z-10">
                  "{TESTIMONIALS[activeIndex].quote}"
                </p>

                {/* Author Info */}
                <div className="border-t border-zinc-900 pt-6">
                  <h4 className="text-base font-orbitron font-bold text-cyber-cyan tracking-wider uppercase">
                    {TESTIMONIALS[activeIndex].name}
                  </h4>
                  <p className="text-zinc-500 text-xs tracking-widest mt-1 uppercase">
                    {TESTIMONIALS[activeIndex].role} // <span className="text-cyber-purple">{TESTIMONIALS[activeIndex].affiliation}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation controls */}
            <div className="flex justify-between items-center mt-10">
              {/* Slide indicators */}
              <div className="flex space-x-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      activeIndex === idx ? 'bg-cyber-cyan w-6' : 'bg-zinc-800 hover:bg-zinc-700'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Arrow controls */}
              <div className="flex space-x-3">
                <button
                  onClick={handlePrev}
                  className="p-2.5 bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all rounded-sm cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all rounded-sm cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
