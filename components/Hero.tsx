import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';

export const Hero: React.FC = () => {
  const [isToday, setIsToday] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse position for parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring animation for mouse movement
  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), springConfig);
  const y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-20, 20]), springConfig);
  
  // Inverse movement for background
  const bgX = useSpring(useTransform(mouseX, [-0.5, 0.5], [10, -10]), springConfig);
  const bgY = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth) - 0.5);
      mouseY.set((e.clientY / innerHeight) - 0.5);
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    const interval = setInterval(() => {
      setIsToday(prev => !prev);
    }, 4000);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className="relative h-screen w-full flex flex-col justify-center px-6 md:px-12 lg:px-24 overflow-hidden z-10 bg-black perspective-1000">
      
      {/* Parallax Background Visual - High End Robot */}
      <motion.div 
        style={{ x: bgX, y: bgY, scale: 1.1 }}
        className="absolute inset-0 z-0 select-none pointer-events-none"
      >
         <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 0.6 }}
           transition={{ duration: 2 }}
           className="w-full h-full"
         >
            <img 
                src="https://images.unsplash.com/photo-1535378437327-b7128d711d52?q=80&w=2664&auto=format&fit=crop"
                alt="Humanoid Robot" 
                className="w-full h-full object-cover object-center"
            />
         </motion.div>
         <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
         <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50" />
         
         {/* Digital Noise Texture */}
         <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      </motion.div>

      {/* Floating Particles/Data Dust */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-500/30 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * -100],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 5 + Math.random() * 10, 
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      <motion.div 
        style={{ x, y, z: 50 }}
        className="z-10 max-w-4xl mt-20 relative preserve-3d"
      >
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="flex gap-1">
            <span className="h-1 w-1 bg-cyan-500 rounded-full animate-pulse"></span>
            <span className="h-1 w-1 bg-cyan-500/50 rounded-full"></span>
            <span className="h-1 w-1 bg-cyan-500/20 rounded-full"></span>
          </div>
          <span className="font-mono text-cyan-500 text-xs tracking-[0.2em] uppercase">System Online // V.2.04</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.9] text-white mb-12 mix-blend-overlay">
          <span className="block overflow-hidden">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              WE CREATE, DEPLOY
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="block text-white/50"
            >
              AND SERVICE
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              PHYSICAL AGENTS.
            </motion.span>
          </span>
        </h1>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="font-mono text-white/70 max-w-sm text-sm leading-relaxed border-l border-white/20 pl-4"
          >
            The humanoid layer for your business. <br />
            Scalable. Reliable. Ready.
          </motion.p>

          {/* Ticker Switcher */}
          <div className="relative h-16 w-64 overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center rounded-sm group hover:border-cyan-500/30 transition-colors">
             <AnimatePresence mode="wait">
                {isToday ? (
                   <motion.div 
                      key="today"
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -40, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "backOut" }}
                      className="absolute text-2xl font-light tracking-widest text-cyan-400"
                   >
                      TODAY
                   </motion.div>
                ) : (
                   <motion.div 
                      key="tomorrow"
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -40, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "backOut" }}
                      className="absolute text-2xl font-light tracking-widest text-white/20 line-through decoration-red-500 decoration-2"
                   >
                      NOT TOMORROW
                   </motion.div>
                )}
             </AnimatePresence>
             
             {/* Mechanical accents for ticker */}
             <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500/20 group-hover:bg-cyan-500 transition-colors"></div>
             <div className="absolute top-0 right-0 w-1 h-full bg-cyan-500/20 group-hover:bg-cyan-500 transition-colors"></div>
          </div>
        </div>
      </motion.div>

      {/* Footer Tech Specs in Hero */}
      <div className="absolute bottom-12 left-6 md:left-24 right-6 md:right-24 flex justify-between items-end border-t border-white/10 pt-6 z-20">
        <div className="font-mono text-xs text-white/40 flex gap-8">
          <div>
            <span className="block text-white/20 mb-1">MODEL</span>
            PA-X1
          </div>
          <div>
             <span className="block text-white/20 mb-1">LATENCY</span>
             &lt;12ms
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 font-mono text-xs text-cyan-500">
          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
          ALL SYSTEMS NOMINAL
        </div>
      </div>
    </div>
  );
};