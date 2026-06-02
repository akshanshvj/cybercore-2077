import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Brain, Activity, Zap } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section 
      id="about" 
      className="relative py-24 px-4 md:px-8 border-t border-zinc-950 bg-cyber-black overflow-hidden z-10"
    >
      <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Diagnostic HUD Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="glass-panel-cyan p-6 rounded-md relative font-share-tech text-left overflow-hidden">
              {/* Corner tech indicators */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-cyan/20" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-cyan/20" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-cyan" />

              {/* Status Header */}
              <div className="flex justify-between items-center border-b border-zinc-800 pb-4 mb-6">
                <div>
                  <span className="text-xs text-zinc-500 block">SYSTEM_NODE</span>
                  <span className="text-sm font-orbitron font-bold text-white tracking-widest">ANATOMICAL_STATUS</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-emerald-400 font-bold block animate-pulse">● SECURED</span>
                  <span className="text-[10px] text-zinc-600">ID: CN-8822</span>
                </div>
              </div>

              {/* Diagnostic Bars */}
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-1">
                    <span className="flex items-center gap-1.5"><Brain className="w-3.5 h-3.5 text-cyber-cyan" /> NEURAL_CONNECTIVITY</span>
                    <span className="text-cyber-cyan">94.2%</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-cyber-cyan h-full shadow-glow-cyan" 
                      initial={{ width: 0 }}
                      whileInView={{ width: '94.2%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-1">
                    <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-cyber-purple" /> SYNAPTIC_BANDWIDTH</span>
                    <span className="text-cyber-purple">88.5%</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-cyber-purple h-full shadow-glow-purple" 
                      initial={{ width: 0 }}
                      whileInView={{ width: '88.5%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-1">
                    <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-cyber-pink" /> BIOMETRIC_INTEGRITY</span>
                    <span className="text-cyber-pink">99.1%</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-cyber-pink h-full" 
                      initial={{ width: 0 }}
                      whileInView={{ width: '99.1%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.4 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-zinc-400 mb-1">
                    <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-cyber-yellow" /> MEMBRANE_DEFENSE</span>
                    <span className="text-cyber-yellow">76.3%</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-cyber-yellow h-full" 
                      initial={{ width: 0 }}
                      whileInView={{ width: '76.3%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.5 }}
                    />
                  </div>
                </div>
              </div>

              {/* HUD Grid Stats details */}
              <div className="grid grid-cols-2 gap-4 mt-8 border-t border-zinc-800 pt-6 text-xs text-zinc-500">
                <div>
                  <span className="block uppercase text-[10px] text-zinc-600 mb-0.5">LATENT_CORE</span>
                  <span className="text-white font-mono">Q-CORE_ACTIVE_10S</span>
                </div>
                <div>
                  <span className="block uppercase text-[10px] text-zinc-600 mb-0.5">SIGNAL_FREQ</span>
                  <span className="text-cyber-cyan font-mono">4.22 GHZ // DYNAMIC</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-7 text-left space-y-6 md:space-y-8 order-1 lg:order-2"
          >
            <motion.div variants={itemVariants}>
              <span className="font-share-tech text-xs tracking-[0.25em] text-cyber-purple block mb-2 uppercase">
                // SUBSECTION_01
              </span>
              <h2 className="text-3xl md:text-4xl font-orbitron font-black text-white uppercase tracking-tight">
                EVOLUTION IS AN INTENTIONAL DESIGN
              </h2>
              <div className="w-20 h-[3px] bg-cyber-purple mt-3" />
            </motion.div>

            <motion.p variants={itemVariants} className="text-zinc-400 leading-relaxed font-inter text-base md:text-lg">
              Humanity has reached the outer boundary of biological limitation. Natural evolution takes millions of years, but technology allows us to architect our own evolution in seconds.
            </motion.p>

            <motion.p variants={itemVariants} className="text-zinc-400 leading-relaxed font-inter">
              At **CYBERCORE**, we build the conduits for systemic convergence. By merging carbon-based synapses with quantum processing matrices, we elevate the baseline of human consciousness, agility, and cognitive throughput. We don't just augment biological vessels; we redefine what it means to exist.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 font-share-tech">
              <div className="flex gap-3">
                <span className="text-cyber-cyan font-bold text-sm shrink-0">[01]</span>
                <div>
                  <h4 className="text-white font-bold tracking-wider mb-1 uppercase">COGNITIVE FLUIDITY</h4>
                  <p className="text-zinc-500 text-xs font-inter leading-relaxed">Direct brain-to-grid connections bypass traditional speech and physical input lag entirely.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-cyber-purple font-bold text-sm shrink-0">[02]</span>
                <div>
                  <h4 className="text-white font-bold tracking-wider mb-1 uppercase">PHYSICAL TRANSCENDENCE</h4>
                  <p className="text-zinc-500 text-xs font-inter leading-relaxed">High-torque titanium-fiber prosthetics integrated with adaptive neural feedback arrays.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
