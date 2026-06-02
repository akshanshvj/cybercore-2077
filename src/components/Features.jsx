import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Eye, Activity, Binary, Cpu, Layers } from 'lucide-react';

const FEATURES = [
  {
    id: '01',
    title: 'Neural Interface',
    description: 'Direct high-bandwidth synaptic link connecting human neurons directly to local networks and cloud processing units.',
    icon: Brain,
    glow: 'rgba(0, 240, 255, 0.4)', // cyan
    borderClass: 'hover:border-cyber-cyan/60',
    iconColor: 'text-cyber-cyan',
    glowClass: 'shadow-glow-cyan'
  },
  {
    id: '02',
    title: 'AI Vision System',
    description: 'Integrated ocular prosthesis offering augmented HUD, thermal scan, biometric classification, and tactical threat maps.',
    icon: Eye,
    glow: 'rgba(189, 0, 255, 0.4)', // purple
    borderClass: 'hover:border-cyber-purple/60',
    iconColor: 'text-cyber-purple',
    glowClass: 'shadow-glow-purple'
  },
  {
    id: '03',
    title: 'Cybernetic Limbs',
    description: 'High-density titanium-carbon limbs powered by synthetic muscle fibers, delivering 10x normal muscular torque.',
    icon: Activity,
    glow: 'rgba(255, 0, 85, 0.4)', // pink
    borderClass: 'hover:border-cyber-pink/60',
    iconColor: 'text-cyber-pink',
    glowClass: 'text-glow-pink'
  },
  {
    id: '04',
    title: 'Brain-Computer Integration',
    description: 'Sub-dermal hardware allowing bi-directional flow of complex data packets, unlocking instant memory downloads.',
    icon: Binary,
    glow: 'rgba(252, 238, 10, 0.4)', // yellow
    borderClass: 'hover:border-cyber-yellow/60',
    iconColor: 'text-cyber-yellow',
    glowClass: 'text-glow-yellow'
  },
  {
    id: '05',
    title: 'Quantum Processing Core',
    description: 'Chest-mounted modular processor solving complex cryptographic arrays and rendering reality equations in real time.',
    icon: Cpu,
    glow: 'rgba(0, 85, 255, 0.4)', // blue
    borderClass: 'hover:border-cyber-blue/60',
    iconColor: 'text-cyber-blue',
    glowClass: 'shadow-glow-cyan'
  },
  {
    id: '06',
    title: 'Adaptive Intelligence',
    description: 'Co-processing AI agent residing in the neural cortex, analyzing micro-expressions, predictive combat, and optimization.',
    icon: Layers,
    glow: 'rgba(0, 240, 255, 0.4)', // cyan
    borderClass: 'hover:border-cyber-cyan/60',
    iconColor: 'text-cyber-cyan',
    glowClass: 'shadow-glow-cyan'
  }
];

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section 
      id="features" 
      className="relative py-24 px-4 md:px-8 border-t border-zinc-950 bg-cyber-black overflow-hidden z-10"
    >
      <div className="absolute inset-0 cyber-grid-dense opacity-5 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyber-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="font-share-tech text-xs tracking-[0.25em] text-cyber-cyan uppercase block">
            // AUGMENTATIONS_DATABASE
          </span>
          <h2 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
            HUMAN ENHANCEMENT ARCHITECTURE
          </h2>
          <p className="text-zinc-500 font-share-tech text-xs max-w-xl mx-auto uppercase">
            CALIBRATE PHYSICAL AND COGNITIVE MODULES FOR SYSTEM MERGE
          </p>
          <div className="w-24 h-1 bg-cyber-cyan mx-auto mt-2 shadow-glow-cyan" />
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-share-tech"
        >
          {FEATURES.map((feat) => {
            const IconComponent = feat.icon;
            return (
              <motion.div
                key={feat.title}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`glass-panel p-6 rounded-sm border border-zinc-900/60 relative text-left transition-all duration-300 group overflow-hidden ${feat.borderClass}`}
              >
                {/* Neon glow effect behind card */}
                <div 
                  className="absolute -top-16 -left-16 w-32 h-32 rounded-full blur-[40px] opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none"
                  style={{ backgroundColor: feat.glow }}
                />

                {/* Tech Bracket Overlay (Corner highlights) */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-zinc-800 group-hover:border-cyber-cyan transition-colors" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-zinc-800 transition-colors" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-zinc-800 transition-colors" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-zinc-800 group-hover:border-cyber-purple transition-colors" />

                {/* Top Section with Icon and Index */}
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 bg-zinc-950/80 border border-zinc-900 rounded-sm relative overflow-hidden group-hover:border-zinc-800 transition-colors`}>
                    <IconComponent className={`w-6 h-6 ${feat.iconColor} filter drop-shadow-[0_0_2px_currentColor]`} />
                  </div>
                  <span className="text-zinc-600 text-xs font-mono group-hover:text-cyber-cyan transition-colors">
                    #{feat.id}
                  </span>
                </div>

                {/* Card Info */}
                <h3 className="text-lg md:text-xl font-orbitron font-bold text-white mb-3 uppercase tracking-wider group-hover:text-cyber-cyan transition-colors">
                  {feat.title}
                </h3>
                <p className="text-zinc-400 text-xs font-inter leading-relaxed mb-6 font-normal">
                  {feat.description}
                </p>

                {/* Tech Status Metrics */}
                <div className="flex items-center justify-between text-[10px] text-zinc-500 border-t border-zinc-950 pt-4 uppercase">
                  <span>INSTALL: STABLE</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-ping" />
                    ONLINE
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
