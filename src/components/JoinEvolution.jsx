import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';

export default function JoinEvolution() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or null

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'SUBJECT_NAME_REQUIRED';
    if (!formData.email.trim()) {
      tempErrors.email = 'SECURE_EMAIL_REQUIRED';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'INVALID_NETWORK_EMAIL';
    }
    if (!formData.message.trim()) tempErrors.message = 'PAYLOAD_DATA_EMPTY';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on type
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate terminal connection latency and transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <section 
      id="contact" 
      className="relative py-24 px-4 md:px-8 border-t border-zinc-950 bg-cyber-black overflow-hidden z-10"
    >
      <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto font-share-tech text-left">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="font-share-tech text-xs tracking-[0.25em] text-cyber-purple uppercase block">
            // JOIN_THE_EVOLUTION_PORTAL
          </span>
          <h2 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
            MERGE WITH CYBERCORE
          </h2>
          <p className="text-zinc-500 font-share-tech text-xs max-w-xl mx-auto uppercase">
            ESTABLISH SECURE LINK TO CALIBRATE YOUR SYNAPTIC ARCHITECTURE
          </p>
          <div className="w-24 h-1 bg-cyber-purple mx-auto mt-2 shadow-glow-purple" />
        </div>

        {/* Console Container */}
        <div className="glass-panel p-6 md:p-10 rounded-sm border border-zinc-900 relative">
          {/* Tech brackets */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-cyan/20" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-cyan/20" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-cyan" />

          <AnimatePresence mode="wait">
            {submitStatus === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-12 flex flex-col items-center text-center space-y-6"
              >
                <div className="w-16 h-16 bg-cyber-cyan/10 border border-cyber-cyan rounded-full flex items-center justify-center shadow-glow-cyan">
                  <CheckCircle2 className="w-8 h-8 text-cyber-cyan animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-orbitron font-bold text-white tracking-widest uppercase">
                    TRANSMISSION SUCCESSFUL
                  </h3>
                  <p className="text-zinc-400 text-sm max-w-md font-inter leading-relaxed">
                    Host credentials encrypted and transmitted to Cybercore Lattice Deck 4. 
                    Expect a cortical signal reply on your network node shortly.
                  </p>
                </div>
                <div className="bg-zinc-950/80 border border-zinc-900 rounded-sm p-4 text-xs text-zinc-500 font-mono w-full max-w-sm space-y-1">
                  <div>TRANSMIT_SECURE: PASS</div>
                  <div>HASH: {Math.random().toString(16).substring(2, 10).toUpperCase()}A2D87FF</div>
                  <div>STATUS: STACKED_IN_QUEUE</div>
                </div>
                <button
                  onClick={() => setSubmitStatus(null)}
                  className="px-6 py-2.5 bg-transparent border border-cyber-cyan/30 hover:border-cyber-cyan text-white hover:text-cyber-cyan font-bold tracking-widest uppercase transition-all duration-300 rounded-sm cursor-pointer"
                >
                  NEW TRANSMISSION
                </button>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 relative"
                noValidate
              >
                <div className="absolute top-2 right-2 text-[10px] text-zinc-600 font-mono">
                  [SHELL_UPLOADER: SECURE]
                </div>

                {/* Name field */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                    <span>NAME // SUBJECT_IDENTITY</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="ENTER FULL COGNITIVE IDENTITY"
                    disabled={isSubmitting}
                    className={`w-full bg-zinc-950/80 border text-white font-mono text-sm px-4 py-3.5 focus:outline-none focus:ring-1 transition-all rounded-sm placeholder:text-zinc-700 ${
                      errors.name 
                        ? 'border-cyber-pink focus:ring-cyber-pink' 
                        : 'border-zinc-800 focus:border-cyber-cyan focus:ring-cyber-cyan'
                    }`}
                  />
                  {errors.name && (
                    <span className="text-[10px] text-cyber-pink font-mono flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email field */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-zinc-400">
                    EMAIL // TRANS-RECEIVER_PORT
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="ENTER SECURE GRID CORRESPONDENCE"
                    disabled={isSubmitting}
                    className={`w-full bg-zinc-950/80 border text-white font-mono text-sm px-4 py-3.5 focus:outline-none focus:ring-1 transition-all rounded-sm placeholder:text-zinc-700 ${
                      errors.email 
                        ? 'border-cyber-pink focus:ring-cyber-pink' 
                        : 'border-zinc-800 focus:border-cyber-cyan focus:ring-cyber-cyan'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-[10px] text-cyber-pink font-mono flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" /> {errors.email}
                    </span>
                  )}
                </div>

                {/* Message field */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-zinc-400">
                    MESSAGE // DATA_PAYLOAD
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="ENTER QUANTUM DATA DETAILS TO ENCRYPT"
                    disabled={isSubmitting}
                    className={`w-full bg-zinc-950/80 border text-white font-mono text-sm px-4 py-3.5 focus:outline-none focus:ring-1 transition-all rounded-sm placeholder:text-zinc-700 ${
                      errors.message 
                        ? 'border-cyber-pink focus:ring-cyber-pink' 
                        : 'border-zinc-800 focus:border-cyber-cyan focus:ring-cyber-cyan'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-[10px] text-cyber-pink font-mono flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-cyber-cyan disabled:bg-zinc-900 disabled:text-zinc-600 disabled:shadow-none hover:bg-cyber-purple text-cyber-black hover:text-white font-bold tracking-widest uppercase transition-all duration-300 shadow-glow-cyan hover:shadow-glow-purple cyber-button-clip flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Cpu className="w-4 h-4 animate-spin" />
                      <span>ENCRYPTING AND TRANSMITTING...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SUBMIT TRANSMISSION</span>
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
