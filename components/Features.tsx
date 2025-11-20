import React, { useRef, useEffect } from 'react';
import { ScanEye, Bot, ShieldCheck, Zap, ArrowUpRight, Terminal, Lock, Globe, Activity, Crosshair } from 'lucide-react';
import { Section, TechBadge, Reveal, DiagonalPattern, CornerBorder } from './UI';
import { motion } from 'framer-motion';

interface BentoItemProps {
  children: React.ReactNode;
  className?: string;
  title: string;
  delay?: number;
  icon?: React.ReactNode;
  specs?: string[];
  action?: string;
  accent?: "cyan" | "emerald" | "amber" | "rose";
}

const BentoItem: React.FC<BentoItemProps> = ({ children, className, title, delay = 0, icon, specs, action = "VIEW", accent = "cyan" }) => {
  const accentColors = {
    cyan: "text-cyan-400 border-cyan-500/30",
    emerald: "text-emerald-400 border-emerald-500/30",
    amber: "text-amber-400 border-amber-500/30",
    rose: "text-rose-400 border-rose-500/30"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01, borderColor: 'rgba(255,255,255,0.2)' }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, margin: "-50px" }}
      className={`bg-[#0a0a0a] border border-white/10 p-6 flex flex-col justify-between transition-all duration-300 group overflow-hidden relative ${className}`}
    >
      <DiagonalPattern opacity={0.03} />
      <CornerBorder className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-white/20" />
      
      {/* Header */}
      <div className="relative z-10 flex justify-between items-start mb-4">
         <div className="flex items-center gap-2 text-white/40 group-hover:text-white/80 transition-colors">
            {icon && React.cloneElement(icon as React.ReactElement, { size: 14 })}
            <span className="font-mono text-xs uppercase tracking-widest">{title}</span>
         </div>
         {/* Action Button */}
         <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <div className={`bg-white/5 border ${accentColors[accent].split(' ')[1]} px-2 py-1 flex items-center gap-1`}>
                <span className={`font-mono text-[9px] ${accentColors[accent].split(' ')[0]}`}>{action}</span>
                <ArrowUpRight size={10} className={accentColors[accent].split(' ')[0]} />
             </div>
         </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-grow flex flex-col">
        {children}
      </div>
      
      {/* Footer Specs */}
      {specs && (
        <div className="relative z-10 mt-6 pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
           {specs.map((spec, i) => (
             <div key={i} className="font-mono text-[10px] text-white/30 flex flex-col">
                <span className="text-white/20 mb-0.5">SPEC_0{i+1}</span>
                <span className="text-white/60">{spec}</span>
             </div>
           ))}
        </div>
      )}
    </motion.div>
  );
};

const LidarView: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseRef.current = {
        x: (e.clientX / innerWidth) * 2 - 1,
        y: (e.clientY / innerHeight) * 2 - 1
      };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const points: {x: number, y: number, z: number, color: string}[] = [];
    const numPoints = 800;
    
    // Generate environment points
    for (let i = 0; i < numPoints; i++) {
       const r = Math.random();
       if (r > 0.6) {
           // Floor/Ground
           points.push({
               x: (Math.random() - 0.5) * 800,
               y: 80,
               z: (Math.random() - 0.5) * 800 + 200,
               color: '#333' 
           });
       } else {
           // Sphere shape object
           const u = Math.random() * Math.PI * 2;
           const v = Math.random() * Math.PI * 2;
           const radius = 60 + Math.random() * 20;
           const x = radius * Math.sin(u) * Math.cos(v);
           const y = radius * Math.sin(u) * Math.sin(v);
           const z = radius * Math.cos(u);
           points.push({ x, y, z, color: '#06b6d4' });
       }
    }

    let time = 0;
    const render = () => {
        const rect = canvas.getBoundingClientRect();
        if (canvas.width !== rect.width) canvas.width = rect.width;
        if (canvas.height !== rect.height) canvas.height = rect.height;
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        time += 0.01;
        
        const rotX = 0.4; 
        const rotY = time * 0.5 + mouseRef.current.x * 0.2;

        // Laser Scan Line position
        const scanZ = (Math.sin(time * 2) * 400) + 200;

        const projectedPoints = points.map(p => {
            let {x, y, z} = p;
            const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
            let x1 = x * cosY - z * sinY;
            let z1 = x * sinY + z * cosY;
            const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
            let y2 = y * cosX - z1 * sinX;
            let z2 = y * sinX + z1 * cosX;
            z2 += 400;
            const scale = 300 / (300 + z2);
            
            // Highlight points near scan line
            const isScanned = Math.abs(p.z - scanZ) < 40;
            
            return { 
              x: cx + x1 * scale, 
              y: cy + y2 * scale, 
              scale, 
              z: z2, 
              baseColor: p.color,
              highlight: isScanned 
            };
        }).sort((a, b) => b.z - a.z);

        projectedPoints.forEach(p => {
            if (p.scale > 0) {
                const alpha = Math.max(0.1, 1 - (p.z / 1000));
                ctx.fillStyle = p.highlight ? '#ffffff' : (p.baseColor === '#06b6d4' ? `rgba(6, 182, 212, ${alpha})` : `rgba(40, 40, 40, ${alpha})`);
                const size = p.highlight ? Math.max(1.5, p.scale * 3.5) : Math.max(1, p.scale * 2.5);
                ctx.fillRect(p.x, p.y, size, size);
            }
        });
        
        // Draw Scan Line UI
        ctx.strokeStyle = "rgba(6, 182, 212, 0.1)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, cy + 20);
        ctx.lineTo(canvas.width, cy + 20);
        ctx.stroke();

        animationId = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

export const PhysicalAI: React.FC = () => {
  return (
    <Section className="bg-[#050505] py-32">
      <div className="mb-16 flex flex-col md:flex-row justify-between items-end px-6 md:px-0">
        <div>
          <TechBadge>COMPACT FEATURES</TechBadge>
          <Reveal>
            <h2 className="text-4xl md:text-6xl mt-6 font-light text-white">The physical AI for<br/>your business.</h2>
          </Reveal>
        </div>
        <p className="text-white/40 font-mono text-sm max-w-xs mt-6 md:mt-0 text-right">
           Full stack autonomy from perception to actuation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 md:grid-rows-2 gap-4 h-auto md:h-[700px]">
        
        {/* 1. LIDAR / PERCEPTION (Large) */}
        <BentoItem 
            title="Spatial Awareness" 
            icon={<ScanEye />}
            className="md:col-span-2 md:row-span-2 min-h-[300px]"
            specs={["LiDAR: 120m", "FOV: 360°"]}
            action="LIVE VIEW"
        >
           <div className="absolute inset-0 top-10 flex items-center justify-center">
               <div className="w-full h-full opacity-80 hover:opacity-100 transition-opacity duration-500">
                  <LidarView />
               </div>
           </div>
           <div className="absolute bottom-4 left-6 font-mono text-xs text-cyan-500 flex gap-2 items-center z-20">
               <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" />
               MAPPING ENVIRONMENT
           </div>
           <div className="absolute top-4 right-4 z-20">
             <Crosshair size={20} className="text-white/20" />
           </div>
        </BentoItem>

        {/* 2. NEURAL CORE (Medium) */}
        <BentoItem 
            title="Neural Engine" 
            icon={<Bot />}
            className="md:col-span-2 min-h-[250px]"
            accent="emerald"
            specs={["OPS: 400 TOPS", "LATENCY: <4ms"]}
        >
            <div className="relative h-full w-full overflow-hidden flex items-center justify-center mt-2 perspective-container">
               {/* Isometric Card for Neural Network */}
               <motion.div 
                  animate={{ rotateX: [10, 15, 10], rotateY: [-12, -15, -12] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-48 h-32 bg-[#0f0f0f] border border-emerald-500/20 rounded transform preserve-3d shadow-2xl"
                  style={{ transformStyle: 'preserve-3d' }}
               >
                  <div className="absolute inset-0 flex flex-col p-3 font-mono text-[8px] text-emerald-500/60 leading-tight overflow-hidden bg-black/50 backdrop-blur-sm">
                    <div className="text-emerald-400 mb-2 border-b border-emerald-500/20 pb-1 flex justify-between">
                        <span>KERNEL.SYS</span>
                        <span>RUNNING</span>
                    </div>
                    {Array.from({length: 6}).map((_, i) => (
                        <div key={i} className="opacity-50 flex justify-between">
                           <span>NODE_{i}</span>
                           <span>0x{Math.random().toString(16).substr(2, 4)}</span>
                        </div>
                    ))}
                  </div>
                  {/* Pulsing Connection Nodes */}
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -right-1 top-4 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_currentColor]"
                  />
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, delay: 1, repeat: Infinity }}
                    className="absolute -left-1 bottom-4 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_currentColor]"
                  />
               </motion.div>
               
               {/* Background Grid Floor */}
               <div className="absolute inset-0 border-t border-white/5 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom pointer-events-none"></div>
            </div>
        </BentoItem>

        {/* 3. SECURITY (Tall) */}
        <BentoItem 
            title="Enterprise Security" 
            icon={<Lock />}
            className="md:col-span-1 min-h-[250px]"
            accent="rose"
            action="AUDIT"
        >
            <div className="flex-grow flex flex-col items-center justify-center relative mt-4 group-hover:scale-110 transition-transform duration-500">
               <div className="relative w-24 h-24 flex items-center justify-center">
                  <motion.div 
                     animate={{ rotate: 360 }}
                     transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                     className="absolute inset-0 border-2 border-dashed border-rose-500/30 rounded-full"
                  />
                  <motion.div 
                     animate={{ rotate: -360 }}
                     transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                     className="absolute inset-2 border border-rose-500/20 rounded-full"
                  />
                  <ShieldCheck size={32} className="text-rose-500" />
               </div>
               <div className="mt-6 text-center">
                  <div className="font-mono text-xs text-rose-400 mb-1">MIL-SPEC ENCRYPTION</div>
                  <div className="text-[10px] text-white/40">AES-256 / SOC2 COMPLIANT</div>
               </div>
            </div>
        </BentoItem>

        {/* 4. CONNECTIVITY (Wide) */}
        <BentoItem 
            title="Fleet Mesh" 
            icon={<Globe />}
            className="md:col-span-1 min-h-[250px]"
            accent="amber"
            action="NET"
        >
             <div className="flex-grow relative flex items-center justify-center mt-2">
                 <div className="relative grid grid-cols-3 gap-2">
                    {[1,2,3,4,5,6,7,8,9].map((n, i) => (
                        <motion.div 
                          key={n}
                          initial={{ opacity: 0.2 }}
                          animate={{ opacity: [0.2, 1, 0.2] }}
                          transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                          className="w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_5px_orange]"
                        />
                    ))}
                    {/* Connecting Lines SVG */}
                    <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                        <path d="M4 4 L16 4 L28 4 M4 16 L16 16 L28 16 M4 28 L16 28 L28 28 M4 4 L4 28 M16 4 L16 28 M28 4 L28 28" stroke="orange" strokeWidth="0.5" strokeOpacity="0.2" fill="none" />
                    </svg>
                 </div>
             </div>
             <div className="mt-4 text-center">
                <div className="font-mono text-xs text-amber-400">LOCAL + CLOUD</div>
             </div>
        </BentoItem>

      </div>
    </Section>
  );
};

export const Service: React.FC = () => {
  return (
    <Section className="border-y border-white/5 bg-black py-24">
       <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-center">
          <div className="w-full md:w-1/2">
             <TechBadge type="default">CONTINUOUS SUPPORT</TechBadge>
             <Reveal>
                 <h2 className="text-4xl md:text-5xl font-light mt-8 text-white mb-6">
                    Always online. <br/>
                    Always evolving.
                 </h2>
                 <p className="text-white/50 text-lg leading-relaxed mb-8">
                    Our RaaS (Robots as a Service) model ensures your fleet is never obsolete. 
                    We push over-the-air updates weekly, improving pathfinding, object recognition, 
                    and efficiency metrics automatically.
                 </p>
                 
                 <div className="grid grid-cols-2 gap-6">
                    <div className="flex flex-col border-l border-white/10 pl-4">
                       <span className="text-2xl text-white font-light">24/7</span>
                       <span className="text-xs font-mono text-white/40 uppercase mt-1">Command Center</span>
                    </div>
                    <div className="flex flex-col border-l border-white/10 pl-4">
                       <span className="text-2xl text-white font-light">4hr</span>
                       <span className="text-xs font-mono text-white/40 uppercase mt-1">On-site Response</span>
                    </div>
                 </div>
             </Reveal>
          </div>
          
          <div className="w-full md:w-1/2 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur-3xl rounded-full"></div>
              <div className="relative bg-[#0a0a0a] border border-white/10 p-8 rounded-sm overflow-hidden">
                  <DiagonalPattern opacity={0.05} />
                  <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                     <div className="flex gap-3 items-center">
                        <Terminal size={18} className="text-white/60" />
                        <span className="font-mono text-xs text-white/60">UPDATE_LOG.TXT</span>
                     </div>
                     <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="font-mono text-[10px] text-emerald-500 uppercase">Live</span>
                     </div>
                  </div>
                  
                  <div className="space-y-4 font-mono text-xs">
                      <motion.div 
                         initial={{ opacity: 0, x: -10 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         transition={{ delay: 0.2 }}
                         className="flex gap-4"
                      >
                         <span className="text-white/30">10:42:01</span>
                         <span className="text-cyan-400">Downloading Patch v2.4.1...</span>
                      </motion.div>
                      <motion.div 
                         initial={{ opacity: 0, x: -10 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         transition={{ delay: 0.4 }}
                         className="flex gap-4"
                      >
                         <span className="text-white/30">10:42:05</span>
                         <span className="text-white/80">Optimizing grasping algorithms</span>
                      </motion.div>
                      <motion.div 
                         initial={{ opacity: 0, x: -10 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         transition={{ delay: 0.6 }}
                         className="flex gap-4"
                      >
                         <span className="text-white/30">10:42:12</span>
                         <span className="text-white/80">Calibrating depth sensors</span>
                      </motion.div>
                      <motion.div 
                         initial={{ opacity: 0, x: -10 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         transition={{ delay: 0.8 }}
                         className="flex gap-4"
                      >
                         <span className="text-white/30">10:42:15</span>
                         <span className="text-emerald-400">Update Complete. Systems Nominal.</span>
                      </motion.div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-8 w-full bg-white/5 h-1 overflow-hidden">
                     <motion.div 
                        initial={{ width: "0%" }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 2, delay: 0.2 }}
                        className="h-full bg-cyan-500 shadow-[0_0_10px_cyan]"
                     />
                  </div>
              </div>
          </div>
       </div>
    </Section>
  );
};