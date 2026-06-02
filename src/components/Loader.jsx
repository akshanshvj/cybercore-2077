import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BOOT_LOGS = [
  'CONNECTING TO SECURE NEURAL PORT...',
  'SECURE CONNECTION ESTABLISHED. PROTOCOL IPv6.2077',
  'LOADING COGNITIVE ENHANCEMENT ENGINE...',
  'SYNCHRONIZING QUANTUM PROCESSING CORES...',
  'DETAILED CYBERNETIC CALIBRATION IN PROGRESS...',
  'INJECTING SYNAPTIC MEMORY MAPPINGS...',
  'INITIALIZING SYSTEM HUD OVERLAY...',
  'CYBERCORE NEURAL INTERFACE ONLINE. WELCOME USER.'
];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    // Progress counter animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            onComplete();
          }, 600); // Wait a bit before completing
          return 100;
        }
        // Random incremental values for futuristic loading feel
        const increment = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  useEffect(() => {
    // Add logs gradually as progress increases
    if (logIndex < BOOT_LOGS.length) {
      const nextLogTime = (100 / BOOT_LOGS.length) * (logIndex + 1);
      if (progress >= nextLogTime || progress === 100) {
        setLogs((prev) => [...prev, BOOT_LOGS[logIndex]]);
        setLogIndex((prev) => prev + 1);
      }
    }
  }, [progress, logIndex]);

  return (
    <motion.div
      className="fixed inset-0 bg-cyber-black z-[99999] flex flex-col justify-between p-6 md:p-12 font-share-tech select-none"
      initial={{ opacity: 1 }}
      exit={{ 
        y: '-100%',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
      }}
    >
      {/* Background HUD Accents */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-20" />
      <div className="absolute top-0 left-0 w-full h-1 bg-cyber-cyan/30 animate-scanline" />

      {/* Top Header */}
      <div className="flex justify-between items-center text-xs md:text-sm text-cyber-cyan border-b border-cyber-cyan/10 pb-4 z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-cyber-cyan animate-pulse inline-block" />
          <span>CYBERCORE_2077 // BOOT_SEQUENCE</span>
        </div>
        <div className="hidden sm:block">
          <span>PORT: AX-990 // NODE: SECURE</span>
        </div>
      </div>

      {/* Main Loader Content */}
      <div className="flex-1 flex flex-col justify-center items-start max-w-3xl mx-auto w-full py-12 z-10">
        {/* Terminal Logs Output */}
        <div className="w-full h-64 overflow-y-auto mb-8 pr-4 text-left flex flex-col gap-1 text-sm md:text-base text-zinc-400">
          {logs.map((log, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-3"
            >
              <span className="text-cyber-purple shrink-0">[{(idx * 0.47).toFixed(2)}s]</span>
              <span className={idx === BOOT_LOGS.length - 1 ? "text-cyber-cyan text-glow-cyan font-bold" : ""}>
                {log}
              </span>
            </motion.div>
          ))}
          {progress < 100 && (
            <div className="flex items-center gap-1.5 text-cyber-cyan animate-pulse">
              <span className="shrink-0">[running]</span>
              <span className="w-1.5 h-4 bg-cyber-cyan inline-block animate-blink" />
            </div>
          )}
        </div>

        {/* Loading Progress Percentage & Bar */}
        <div className="w-full">
          <div className="flex justify-between items-end mb-3">
            <div>
              <h2 className="text-2xl md:text-4xl text-cyber-cyan font-bold font-orbitron tracking-widest text-glow-cyan">
                {progress}%
              </h2>
              <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">
                Calibrating cybernetic hardware configurations
              </p>
            </div>
            <div className="text-right text-xs text-cyber-purple">
              <span>STATUS: {progress === 100 ? 'COMPLETE' : 'LOAD_ENGINES'}</span>
            </div>
          </div>

          {/* Glowing bar */}
          <div className="w-full h-2 bg-zinc-900 border border-zinc-800 relative overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyber-blue via-cyber-cyan to-cyber-purple shadow-glow-cyan"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
            {/* HUD bracket markers */}
            <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-zinc-800" />
            <div className="absolute top-0 bottom-0 left-2/4 w-[1px] bg-zinc-800" />
            <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-zinc-800" />
          </div>
        </div>
      </div>

      {/* Bottom Footer Info */}
      <div className="flex justify-between items-center text-[10px] md:text-xs text-zinc-600 border-t border-zinc-900 pt-4 z-10">
        <div>
          <span>© 2077 CYBERCORE CORP. ALL INTELLECTUAL ASSETS SECURED.</span>
        </div>
        <div className="flex gap-4">
          <span>LATENCY: 0.04ms</span>
          <span>SYS_TEMP: 32°C</span>
        </div>
      </div>
    </motion.div>
  );
}
