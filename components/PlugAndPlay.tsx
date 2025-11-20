import React from 'react';
import { Reveal, TechBadge, CornerBorder } from './UI';
import { motion } from 'framer-motion';
import { Cable, Cpu } from 'lucide-react';

export const PlugAndPlay: React.FC = () => {
  return (
    <section className="py-32 bg-[#080808] relative overflow-hidden border-b border-white/5">
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
       
       <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col items-center text-center mb-24">
             <TechBadge>MODULAR DEPLOYMENT</TechBadge>
             <Reveal width="100%" className="flex flex-col items-center">
                <h2 className="text-4xl md:text-6xl font-light mt-6 mb-6 text-white">Plug and play <br/>workforce.</h2>
                <p className="text-white/50 max-w-2xl text-lg font-light">
                   Our modular solutions allow us to deploy humanoids across your business — ready to augment your current workforce and be the perfect companion for your team.
                </p>
             </Reveal>
          </div>

          {/* Animation: Two parts locking together */}
          <div className="h-[400px] w-full flex items-center justify-center relative">
             {/* Connector Lines - Schematic Background */}
             <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                <div className="w-full h-[1px] bg-white"></div>
                <div className="absolute h-full w-[1px] bg-white"></div>
                <div className="w-[600px] h-[200px] border border-dashed border-white/50"></div>
             </div>

             <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
                
                {/* Left Module (Workforce) */}
                <motion.div 
                   initial={{ x: -120, opacity: 0 }}
                   whileInView={{ x: -5, opacity: 1 }}
                   transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                   viewport={{ once: true, amount: 0.5 }}
                   className="w-1/3 h-56 bg-[#0c0c0c] border border-white/10 rounded-l-sm flex items-center justify-end relative shadow-2xl z-10 group overflow-visible"
                >
                   <CornerBorder className="opacity-30" />
                   <div className="absolute top-2 left-4 flex gap-2">
                      <div className="w-1 h-1 bg-white/30 rounded-full"></div>
                      <div className="w-1 h-1 bg-white/30 rounded-full"></div>
                   </div>

                   <div className="absolute inset-0 overflow-hidden rounded-l-sm">
                       <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/80 z-10"></div>
                       <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-10 grayscale" alt="Factory Floor" />
                   </div>
                   
                   <div className="absolute right-12 top-1/2 -translate-y-1/2 text-right z-20">
                      <div className="flex items-center justify-end gap-2 mb-1 text-white/30 group-hover:text-white transition-colors">
                        <span className="font-mono text-[10px] uppercase">Environment</span>
                        <Cable size={14} />
                      </div>
                      <div className="text-white font-light text-xl">Production Line</div>
                   </div>
                   
                   {/* Male Connector */}
                   <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-6 h-32 bg-[#151515] border-y border-r border-white/20 flex flex-col justify-between py-2">
                      {[1,2,3,4,5].map(i => <div key={i} className="w-full h-[2px] bg-white/10"></div>)}
                   </div>
                </motion.div>

                {/* Right Module (Robot) */}
                <motion.div 
                   initial={{ x: 120, opacity: 0 }}
                   whileInView={{ x: 5, opacity: 1 }}
                   transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                   viewport={{ once: true, amount: 0.5 }}
                   className="w-1/3 h-56 bg-[#0a0a0a] border border-white/10 border-l-cyan-500/20 rounded-r-sm flex items-center justify-start relative shadow-[0_0_50px_rgba(6,182,212,0.05)] z-10 group"
                >
                   <CornerBorder className="opacity-30 border-cyan-500/30" />
                   <div className="absolute top-2 right-4 flex gap-2">
                      <div className="w-1 h-1 bg-cyan-500/50 rounded-full"></div>
                      <div className="w-1 h-1 bg-cyan-500/50 rounded-full"></div>
                   </div>

                   <div className="absolute inset-0 overflow-hidden rounded-r-sm">
                       <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/80 z-10"></div>
                       <img src="https://images.unsplash.com/photo-1535378437327-b7128d711d52?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-10 grayscale" alt="Robot" />
                   </div>
                   
                   <div className="absolute left-12 top-1/2 -translate-y-1/2 text-left z-20">
                      <div className="flex items-center gap-2 mb-1 text-cyan-500/50 group-hover:text-cyan-400 transition-colors">
                        <Cpu size={14} />
                        <span className="font-mono text-[10px] uppercase">Module</span>
                      </div>
                      <div className="text-white font-light text-xl">Physical Agent</div>
                   </div>
                   
                   {/* Female Connector Slot */}
                   <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-6 h-36 bg-[#050505] border border-white/10 border-l-0 rounded-l-sm"></div>
                </motion.div>

                {/* Locking Effect Overlay */}
                <motion.div
                   initial={{ opacity: 0, scale: 1.5 }}
                   whileInView={{ opacity: [0, 1, 0], scale: 1 }}
                   transition={{ duration: 0.6, delay: 1.1 }}
                   viewport={{ once: true }}
                   className="absolute z-30 w-16 h-16 border border-cyan-400/80 rotate-45 shadow-[0_0_20px_cyan]"
                />
                
             </div>
          </div>
       </div>
    </section>
  );
};