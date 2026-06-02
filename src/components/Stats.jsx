import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function Counter({ value, duration = 2, suffix = "", decimals = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseFloat(value);
    if (start === end) return;

    // Total duration in ms
    const totalMiliseconds = duration * 1000;
    const incrementTime = 30; // 30ms step
    const steps = totalMiliseconds / incrementTime;
    const stepIncrement = (end - start) / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const nextVal = start + stepIncrement * currentStep;
      
      if (currentStep >= steps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(nextVal);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  const formattedCount = decimals > 0 
    ? count.toFixed(decimals) 
    : Math.floor(count).toLocaleString();

  return (
    <span ref={ref}>
      {formattedCount}{suffix}
    </span>
  );
}

export default function Stats() {
  const STATS_DATA = [
    {
      id: 'S1',
      title: 'Enhanced Humans',
      value: 50,
      suffix: 'M+',
      decimals: 0,
      label: 'TOTAL_HOST_TRANSFERS',
      glowColor: 'text-cyber-cyan'
    },
    {
      id: 'S2',
      title: 'Neural Accuracy',
      value: 99.9,
      suffix: '%',
      decimals: 1,
      label: 'SYNAPTIC_MATCH_RATE',
      glowColor: 'text-cyber-purple'
    },
    {
      id: 'S3',
      title: 'AI Connections',
      value: 10,
      suffix: 'B',
      decimals: 0,
      label: 'ACTIVE_LATTICE_LINKS',
      glowColor: 'text-cyber-pink'
    },
    {
      id: 'S4',
      title: 'Vision Index',
      value: 2077,
      suffix: '',
      decimals: 0,
      label: 'RESOLUTION_COEFFICIENT',
      glowColor: 'text-cyber-yellow'
    }
  ];

  return (
    <section 
      className="relative py-16 bg-cyber-black/90 border-y border-zinc-950 px-4 md:px-8 font-share-tech z-10"
    >
      <div className="absolute inset-0 cyber-grid-dense opacity-5 pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS_DATA.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col text-left p-6 bg-zinc-950/40 border border-zinc-900/50 rounded-sm relative overflow-hidden group hover:border-zinc-800 transition-colors"
            >
              {/* Corner mini brackets */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-zinc-800 group-hover:border-cyber-cyan transition-colors" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-zinc-800 group-hover:border-cyber-purple transition-colors" />

              <span className="text-[10px] text-zinc-600 block mb-2 tracking-widest">{stat.label}</span>
              
              <h3 className={`text-3xl md:text-5xl font-orbitron font-black text-white mb-2 tracking-tight ${stat.glowColor} filter drop-shadow-[0_0_1px_currentColor]`}>
                <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              </h3>

              <span className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">
                {stat.title}
              </span>
              
              {/* Animated HUD scanning accent */}
              <div className="absolute right-3 bottom-3 text-[10px] text-zinc-800 font-mono select-none">
                [{stat.id}-LOG_OK]
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
