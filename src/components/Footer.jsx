import React from 'react';
import { Cpu, Github, Twitter, Youtube, Disc, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative bg-cyber-black border-t border-zinc-900 py-12 px-6 overflow-hidden font-share-tech z-10">
      {/* Background HUD decorations */}
      <div className="absolute inset-0 cyber-grid-dense opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 relative z-10">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-cyber-cyan mb-4">
              <Cpu className="w-6 h-6 text-cyber-cyan filter drop-shadow-[0_0_3px_#00f0ff]" />
              <span className="font-orbitron font-black tracking-widest text-xl text-white">
                CYBER<span className="text-cyber-cyan">CORE</span>
                <span className="text-xs text-cyber-purple font-mono ml-1 font-normal tracking-normal">[2077]</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm max-w-sm mb-6 font-inter leading-relaxed">
              We are the pioneers of cybernetic intelligence and anatomical amplification. 
              Engineering human transcendence through next-generation neural nodes, bio-integrated synthetic limbs, and adaptive intelligence cores.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all duration-300 rounded-sm" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all duration-300 rounded-sm" aria-label="Github">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all duration-300 rounded-sm" aria-label="Discord">
                <Disc className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all duration-300 rounded-sm" aria-label="Youtube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-orbitron text-white text-sm tracking-widest uppercase mb-4 border-l-2 border-cyber-cyan pl-2">
              SECTIONS
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li><a href="#hero" className="hover:text-cyber-cyan transition-colors duration-200">&gt; SYSTEM</a></li>
              <li><a href="#about" className="hover:text-cyber-cyan transition-colors duration-200">&gt; EVOLUTION</a></li>
              <li><a href="#features" className="hover:text-cyber-cyan transition-colors duration-200">&gt; AUGMENTS</a></li>
              <li><a href="#timeline" className="hover:text-cyber-cyan transition-colors duration-200">&gt; TIMELINE</a></li>
              <li><a href="#showcase" className="hover:text-cyber-cyan transition-colors duration-200">&gt; SHOWCASE</a></li>
            </ul>
          </div>

          {/* System Terminal Diagnostics */}
          <div>
            <h3 className="font-orbitron text-white text-sm tracking-widest uppercase mb-4 border-l-2 border-cyber-purple pl-2">
              CORE DIAGNOSTICS
            </h3>
            <div className="bg-zinc-950/80 border border-zinc-900 rounded-sm p-4 text-xs font-mono text-zinc-500 space-y-1.5">
              <div className="flex justify-between">
                <span>SECURE_SHELL:</span>
                <span className="text-cyber-cyan">CONNECTED</span>
              </div>
              <div className="flex justify-between">
                <span>NODE_VER:</span>
                <span className="text-white">v8.20.77-PROD</span>
              </div>
              <div className="flex justify-between">
                <span>ENCRYPTION:</span>
                <span className="text-cyber-purple">SHA-512/RSA</span>
              </div>
              <div className="flex justify-between">
                <span>COGNITIVE_LATENCY:</span>
                <span className="text-emerald-400">1.04ms</span>
              </div>
              <div className="flex justify-between">
                <span>FIREWALL:</span>
                <span className="text-emerald-400">OPTIMAL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 gap-4">
          <div>
            <p>© 2077 CYBERCORE CORP. COGNITIVE SYNAPSE ACCESS REGULATED BY MIL-SPEC SECURITY ENFORCEMENT.</p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-cyber-cyan transition-colors">SECURITY TERMS</a>
            <a href="#" className="hover:text-cyber-cyan transition-colors">PROTOCOLS</a>
            <button 
              onClick={scrollToTop}
              className="p-2.5 bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all duration-300 rounded-sm group clickable"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
