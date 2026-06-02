import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Zap, Cpu, Network, UserCheck } from 'lucide-react';

const TIMELINE_EVENTS = [
  {
    year: '2026',
    title: 'AI Revolution',
    subtitle: 'COGNITION_AUTOMATION',
    icon: Cpu,
    description: 'Deep neural networks transition to autonomous agent networks. The global computing lattice shifts to decentralized AI cores, managing energy networks and logical systems autonomously.',
    color: 'from-blue-500 to-cyber-cyan',
    glowColor: 'rgba(0, 240, 255, 0.4)',
    status: 'SYSTEMS_STABLE'
  },
  {
    year: '2038',
    title: 'Neural Integration',
    subtitle: 'SYNAPSE_CONNECTION',
    icon: Network,
    description: 'The first successful bio-silicon interface is established. Sub-dermal cortical implants allow direct brain-computer integration, reducing data transmission latency to sub-10ms ranges.',
    color: 'from-cyber-cyan to-indigo-500',
    glowColor: 'rgba(99, 102, 241, 0.4)',
    status: 'TRANSFERS_SECURE'
  },
  {
    year: '2050',
    title: 'Cybernetic Expansion',
    subtitle: 'BIOMEDICAL_UPGRADE',
    icon: ShieldAlert,
    description: 'Synthetic carbon-fiber limbs and high-torque mechanical augmentations surpass biological limits. The corporate sector adopts mass-scale prosthetics for physical operations.',
    color: 'from-indigo-500 to-cyber-purple',
    glowColor: 'rgba(189, 0, 255, 0.4)',
    status: 'INTEGRITY_OPTIMAL'
  },
  {
    year: '2062',
    title: 'Human-AI Fusion',
    subtitle: 'CONSCIOUSNESS_MERGE',
    icon: Zap,
    description: 'Sub-cortex AI companions are integrated into the human brain. Humans and co-processing AI entities operate as unified cognitive units, accelerating mental calculation limits by 1000x.',
    color: 'from-cyber-purple to-cyber-pink',
    glowColor: 'rgba(255, 0, 85, 0.4)',
    status: 'COGNITION_HIGH'
  },
  {
    year: '2077',
    title: 'Quantum Intelligence Era',
    subtitle: 'UNIVERSAL_LATTICE',
    icon: UserCheck,
    description: 'Establishment of the global Quantum Neural Core. All enhanced humans are wirelessly linked to the central lattice, achieving unified hive intelligence while preserving individual consciousness.',
    color: 'from-cyber-pink to-cyber-yellow',
    glowColor: 'rgba(252, 238, 10, 0.4)',
    status: 'TRANS-HUMAN_VERIFIED'
  }
];

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState(4); // Default to 2077

  const currentEvent = TIMELINE_EVENTS[activeIndex];
  const IconComponent = currentEvent.icon;

  return (
    <section 
      id="timeline" 
      className="relative py-24 px-4 md:px-8 border-t border-zinc-950 bg-cyber-black overflow-hidden z-10"
    >
      <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
      
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-cyber-cyan/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-cyber-purple/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="font-share-tech text-xs tracking-[0.25em] text-cyber-purple uppercase block">
            // EVOLUTIONARY_CHRONOLOGY
          </span>
          <h2 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
            TECHNOLOGY TIMELINE
          </h2>
          <p className="text-zinc-500 font-share-tech text-xs max-w-xl mx-auto uppercase">
            CHRONOLOGICAL ANATOMY OF HUMAN TRANSCENDENCE FROM 2026 TO 2077
          </p>
          <div className="w-24 h-1 bg-cyber-purple mx-auto mt-2 shadow-glow-purple" />
        </div>

        {/* Timeline Interaction Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start font-share-tech">
          
          {/* Left Column: Interactive Timeline Line (4 cols) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col justify-between items-center relative py-4 lg:py-8 lg:min-h-[400px]">
            {/* The vertical connection line */}
            <div className="absolute top-1/2 bottom-1/2 left-4 right-4 h-0.5 lg:top-4 lg:bottom-4 lg:left-1/2 lg:w-0.5 lg:h-auto bg-zinc-900 pointer-events-none -translate-x-1/2 -translate-y-1/2 lg:translate-y-0" />
            
            {/* The active glow vertical connector line */}
            <motion.div 
              className="absolute hidden lg:block w-0.5 bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-pink shadow-glow-cyan"
              initial={{ height: 0 }}
              animate={{ 
                height: `${(activeIndex / (TIMELINE_EVENTS.length - 1)) * 100}%`,
                top: '16px'
              }}
              transition={{ duration: 0.5 }}
            />

            {TIMELINE_EVENTS.map((event, idx) => (
              <button
                key={event.year}
                onClick={() => setActiveIndex(idx)}
                className="relative z-10 flex flex-col lg:flex-row items-center gap-2 group focus:outline-none"
              >
                {/* Year Marker */}
                <motion.div
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-2 bg-cyber-black flex items-center justify-center font-orbitron font-bold text-sm md:text-base cursor-pointer select-none transition-all duration-300 ${
                    activeIndex === idx
                      ? 'border-cyber-cyan text-cyber-cyan text-glow-cyan shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                      : 'border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300'
                  }`}
                  whileHover={{ scale: 1.1 }}
                >
                  {event.year}
                </motion.div>
                
                {/* Label text (Desktop) */}
                <div className="hidden lg:block text-left pl-3">
                  <span className={`text-xs block tracking-widest ${activeIndex === idx ? 'text-cyber-cyan' : 'text-zinc-500 group-hover:text-zinc-400'}`}>
                    {event.title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Right Column: Console Details (8 cols) */}
          <div className="lg:col-span-8 w-full min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-6 md:p-8 rounded-sm border border-zinc-900 relative text-left"
              >
                {/* Visual Accent glow line */}
                <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${currentEvent.color}`} />
                <div className="absolute top-2 right-4 text-[10px] text-zinc-600">
                  [RECONSTRUCT_STAGE_0{activeIndex + 1}]
                </div>

                <div className="flex flex-wrap items-center gap-4 mb-6">
                  {/* Glowing Event Icon */}
                  <div className="p-3 bg-zinc-950/80 border border-zinc-900 rounded-sm text-cyber-cyan">
                    <IconComponent className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-xs text-cyber-purple tracking-[0.2em] uppercase font-mono block">
                      {currentEvent.subtitle}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-orbitron font-black text-white uppercase tracking-wider">
                      {currentEvent.title}
                    </h3>
                  </div>
                </div>

                {/* Main Copy */}
                <p className="text-zinc-400 font-inter text-sm md:text-base leading-relaxed mb-8">
                  {currentEvent.description}
                </p>

                {/* Mini System Info Bar */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-t border-zinc-900 pt-6 text-xs text-zinc-500">
                  <div>
                    <span className="block text-[9px] text-zinc-600 mb-0.5">STATUS</span>
                    <span className="text-emerald-400 font-mono flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      {currentEvent.status}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-zinc-600 mb-0.5">VERIFICATION</span>
                    <span className="text-white font-mono">SECURE_DECRYPT</span>
                  </div>
                  <div className="hidden md:block">
                    <span className="block text-[9px] text-zinc-600 mb-0.5">ESTIMATION_INTEG</span>
                    <span className="text-cyber-cyan font-mono">100%_CALIBRATED</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
