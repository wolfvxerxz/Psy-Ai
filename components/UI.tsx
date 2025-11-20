import React, { ReactNode, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className = "", id }) => (
  <section id={id} className={`relative w-full py-24 px-6 md:px-12 lg:px-24 overflow-hidden ${className}`}>
    {children}
  </section>
);

interface BadgeProps {
  children: ReactNode;
  type?: 'default' | 'active' | 'warning';
}

export const TechBadge: React.FC<BadgeProps> = ({ children, type = 'default' }) => {
  let colors = "border-white/20 text-white/60 bg-white/5";
  if (type === 'active') colors = "border-cyan-500/50 text-cyan-400 bg-cyan-950/10 shadow-[0_0_10px_rgba(34,211,238,0.1)]";
  if (type === 'warning') colors = "border-amber-500/50 text-amber-400 bg-amber-950/10";

  return (
    <span className={`font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 border ${colors} inline-flex items-center gap-2 relative`}>
      {/* Tiny corner accents for the badge itself */}
      <span className="absolute top-0 left-0 w-1 h-1 border-t border-l border-current opacity-50"></span>
      <span className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-current opacity-50"></span>
      
      {type === 'active' && <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_5px_cyan]" />}
      {children}
    </span>
  );
};

export const CornerBorder: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`absolute inset-0 pointer-events-none ${className}`}>
    <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/30"></div>
    <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/30"></div>
    <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/30"></div>
    <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/30"></div>
  </div>
);

export const DiagonalPattern: React.FC<{ className?: string, opacity?: number }> = ({ className = "", opacity = 0.1 }) => (
  <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
    <div 
        className="absolute inset-[-100%] w-[300%] h-[300%]"
        style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,${opacity}) 10px, rgba(255,255,255,${opacity}) 11px)`,
            transform: 'rotate(0deg)'
        }}
    ></div>
  </div>
);

export const MagneticButton: React.FC<{ children: ReactNode; onClick?: () => void; className?: string }> = ({ children, onClick, className = "" }) => (
  <button 
    onClick={onClick}
    className={`group relative flex items-center justify-center gap-3 w-full md:w-auto px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 ${className}`}
  >
    <span className="font-mono text-xs uppercase tracking-[0.2em] text-white group-hover:text-cyan-400 transition-colors">
      {children}
    </span>
    <ArrowRight className="w-4 h-4 text-white/50 group-hover:translate-x-1 group-hover:text-cyan-400 transition-all" />
    
    {/* Corner Accents */}
    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover:border-cyan-500 transition-colors" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-cyan-500 transition-colors" />
  </button>
);

interface RevealProps {
  children: ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({ children, width = "fit-content", delay = 0, className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-75px" });

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }} className={className}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: 0.8, delay: delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export const FadeIn: React.FC<{ children: ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1, delay: delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};