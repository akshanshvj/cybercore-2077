import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Eye, Terminal } from 'lucide-react';

const SHOWCASE_ITEMS = [
  {
    title: 'AI Systems',
    category: 'COGNITIVE_NETWORKS',
    status: 'SYSTEM_OPTIMIZED',
    desc: 'Self-assembling logical frameworks providing global threat prevention, network routing, and hyper-dimensional mathematics.',
    details: ['120,000 PETAFLOPS', 'COGNITIVE REFLEX: 0.01MS', 'AUTONOMOUS DECK: YES'],
    glow: 'rgba(0, 240, 255, 0.15)',
    accent: '#00f0ff'
  },
  {
    title: 'Robotics',
    category: 'KINETIC_SYNTHETICS',
    status: 'MOTOR_STABLE',
    desc: 'Titanium-carbon skeleton structures utilizing artificial muscle networks. Built for maximum resilience in hazardous environments.',
    details: ['TORQUE: 45,000 NM', 'FIBER DENSITY: 98.7%', 'FORCE INTEGRATION: OK'],
    glow: 'rgba(189, 0, 255, 0.15)',
    accent: '#bd00ff'
  },
  {
    title: 'Neural Networks',
    category: 'BIOLOGICAL_LATTICE',
    status: 'SYNAPSE_CLEAR',
    desc: 'Sub-cortex arrays that merge human thoughts into digital packets, mapping conscious memory onto distributed quantum systems.',
    details: ['BANDWIDTH: 100 TB/S', 'HOST INTEGRITY: 99.9%', 'ENCRYPTION: SHIELD-5'],
    glow: 'rgba(255, 0, 85, 0.15)',
    accent: '#ff0055'
  },
  {
    title: 'Augmented Humans',
    category: 'TRANS-HUMAN_BASES',
    status: 'HOST_SYNCHRONIZED',
    desc: 'Organic bodies retrofitted with modern sensory arrays, respiratory enhancement filters, and direct grid connection interfaces.',
    details: ['BIO-EFFICIENCY: +340%', 'UPGRADE NODES: 12/12', 'SYS_TEMP: 36.8 C'],
    glow: 'rgba(252, 238, 10, 0.15)',
    accent: '#fcee0a'
  }
];

function TiltCard({ item }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Coordinate relative to card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Calculate rotation (-15deg to 15deg)
    const rY = (mouseX / (width / 2)) * 10;
    const rX = -(mouseY / (height / 2)) * 10;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className="glass-panel p-6 rounded-sm border border-zinc-900/60 relative text-left overflow-hidden select-none"
    >
      {/* Background glow overlay */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${item.glow} 0%, transparent 60%)`,
        }}
      />

      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-zinc-800" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-zinc-800" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-zinc-800" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-zinc-800" />

      {/* Categories / Headings */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-[10px] tracking-widest text-zinc-500 font-mono">
          &lt; {item.category} &gt;
        </span>
        <span 
          className="text-[9px] font-mono border px-2 py-0.5 rounded-sm"
          style={{ borderColor: `${item.accent}30`, color: item.accent }}
        >
          {item.status}
        </span>
      </div>

      {/* Main Title */}
      <h3 className="text-xl md:text-2xl font-orbitron font-black text-white mb-4 uppercase tracking-wider">
        {item.title}
      </h3>

      {/* Desc */}
      <p className="text-zinc-400 text-xs font-inter leading-relaxed mb-6 font-normal">
        {item.desc}
      </p>

      {/* Diagnostic detail items */}
      <div 
        className="space-y-1.5 border-t border-zinc-900 pt-4 font-mono text-[10px] text-zinc-500"
        style={{ transform: 'translateZ(20px)' }}
      >
        {item.details.map((detail, index) => (
          <div key={index} className="flex justify-between">
            <span>DIAGNOSTIC_LOG_0{index + 1}:</span>
            <span className="text-white font-semibold">{detail}</span>
          </div>
        ))}
      </div>

      {/* Interactive indicator bottom edge */}
      <div 
        className="h-1 w-0 group-hover:w-full absolute bottom-0 left-0 transition-all duration-300"
        style={{ backgroundColor: item.accent }}
      />
    </motion.div>
  );
}

export default function Showcase() {
  return (
    <section 
      id="showcase" 
      className="relative py-24 px-4 md:px-8 border-t border-zinc-950 bg-cyber-black overflow-hidden z-10"
    >
      <div className="absolute inset-0 cyber-grid-dense opacity-5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="font-share-tech text-xs tracking-[0.25em] text-cyber-cyan uppercase block">
            // PLATFORM_CAPABILITIES
          </span>
          <h2 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
            INTERACTIVE SHOWCASE
          </h2>
          <p className="text-zinc-500 font-share-tech text-xs max-w-xl mx-auto uppercase">
            HOVER CARDS TO INTERACT WITH 3D HUD ROTATIONAL MATRICES
          </p>
          <div className="w-24 h-1 bg-cyber-cyan mx-auto mt-2 shadow-glow-cyan" />
        </div>

        {/* 3D Tilt Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-share-tech">
          {SHOWCASE_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <TiltCard item={item} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
