import React from 'react';
import { Activity, HardDrive } from 'lucide-react';
import { TechBadge, Reveal, CornerBorder, DiagonalPattern } from './UI';
import { motion } from 'framer-motion';

const ROBOT_UNITS = [
  { 
    id: "ATLAS-X01", 
    role: "HEAVY LOGISTICS", 
    img: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1000&auto=format&fit=crop", 
    status: "ACTIVE", 
    statusColor: "bg-emerald-500",
    desc: "Autonomous pallet handling and heavy payload transport.",
    specs: ["PAYLOAD: 800KG", "RUNTIME: 14H"]
  },
  { 
    id: "SENTRY-V9", 
    role: "VISUAL INSPECTION", 
    img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop", 
    status: "SCANNING", 
    statusColor: "bg-cyan-500",
    desc: "Sub-millimeter defect detection and perimeter monitoring.",
    specs: ["PRECISION: 0.1MM", "VISUAL: 8K"]
  },
  { 
    id: "NIMBLE-A4", 
    role: "PRECISION ASSEMBLY", 
    img: "https://images.unsplash.com/photo-1562516179-f5d0f92ce3a5?q=80&w=1000&auto=format&fit=crop", 
    status: "MAINTENANCE", 
    statusColor: "bg-amber-500",
    desc: "Fine motor manipulation for electronics and delicate assembly.",
    specs: ["DOF: 32", "GRIP: ADAPTIVE"]
  }
];

export const RealWorld: React.FC = () => {
  return (
    <div className="w-full py-32 bg-[#050505] relative z-10 border-b border-white/5">
      <div className="px-6 md:px-24 mb-24 flex flex-col md:flex-row justify-between items-end">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-light mb-4 text-white">Deployed <br/>Units</h2>
          <p className="text-white/50 font-mono max-w-md mt-4 border-l border-cyan-500/30 pl-4">
             Select an agent to view telemetry and task capability.
          </p>
        </Reveal>
        <div className="mt-6 md:mt-0">
           <TechBadge type="active">LIVE FLEET</TechBadge>
        </div>
      </div>

      {/* Grid of Cards */}
      <div className="px-6 md:px-24 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {ROBOT_UNITS.map((robot, index) => (
          <motion.div 
            key={robot.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="group relative h-[450px] bg-[#0a0a0a] border border-white/10 rounded-sm overflow-hidden hover:border-white/20 transition-all duration-300 flex flex-col"
          >
            <DiagonalPattern opacity={0.05} />
            
            {/* Card Header */}
            <div className="p-6 pb-0 relative z-10 flex justify-between items-start">
               <div>
                  <div className="font-mono text-xs text-white/40 mb-1 flex items-center gap-2">
                    <HardDrive size={12} />
                    {robot.id}
                  </div>
                  <div className="text-white text-xl font-light tracking-tight">{robot.role}</div>
               </div>
               <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-white/30 uppercase">{robot.status}</span>
                  <div className={`w-2 h-2 rounded-full ${robot.statusColor} shadow-[0_0_10px_currentColor]`}></div>
               </div>
            </div>

            {/* Card Visual - Isometric feel */}
            <div className="flex-grow relative perspective-container flex items-center justify-center py-8">
               {/* Floor Grid */}
               <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none" style={{ transform: 'perspective(800px) rotateX(60deg) translateY(50px) scale(1.5)' }}>
                  <div className="w-[300px] h-[300px] border border-white/20 rounded-full"></div>
                  <div className="absolute w-[400px] h-[400px] border border-dashed border-white/10 rounded-full"></div>
                  <div className="absolute w-full h-[1px] bg-white/10"></div>
                  <div className="absolute h-full w-[1px] bg-white/10"></div>
               </div>
               
               {/* Image Container */}
               <motion.div 
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="relative z-10 w-48 h-48 md:w-56 md:h-56 rounded-lg overflow-hidden border border-white/10 shadow-2xl bg-black"
                  style={{ transform: 'perspective(1000px) rotateY(-5deg) rotateX(5deg)' }}
               >
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent z-10"></div>
                  <img src={robot.img} alt={robot.role} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-70 group-hover:opacity-100" />
                  
                  {/* Overlay UI on Image */}
                  <div className="absolute bottom-3 left-3 z-20">
                     <div className="flex items-center gap-1 text-white/60 bg-black/60 backdrop-blur px-2 py-1 rounded border border-white/10">
                        <Activity size={10} />
                        <span className="font-mono text-[8px]">MONITORING</span>
                     </div>
                  </div>
               </motion.div>
            </div>

            {/* Card Footer */}
            <div className="p-6 pt-0 relative z-10 mt-auto">
               <div className="h-[1px] w-full bg-white/5 mb-4"></div>
               <div className="flex justify-between items-end">
                  <div className="flex gap-4">
                     {robot.specs.map((spec, i) => (
                        <div key={i} className="flex flex-col">
                           <span className="font-mono text-[9px] text-white/30 mb-1">{spec.split(':')[0]}</span>
                           <span className="font-mono text-xs text-white/70">{spec.split(':')[1]}</span>
                        </div>
                     ))}
                  </div>
                  <button className="w-8 h-8 border border-white/10 bg-white/5 flex items-center justify-center hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-colors group-hover:scale-110 duration-300">
                     <div className="w-1.5 h-1.5 bg-current rounded-sm"></div>
                  </button>
               </div>
            </div>
            
            {/* Active Corner */}
            <CornerBorder className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-cyan-500" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};