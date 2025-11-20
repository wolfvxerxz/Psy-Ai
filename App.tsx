import React, { useEffect, useRef, useState } from 'react';
import { Hero } from './components/Hero';
import { RealWorld } from './components/RealWorld';
import { Productivity } from './components/Productivity';
import { PlugAndPlay } from './components/PlugAndPlay';
import { PhysicalAI, Service } from './components/Features';
import { Contact } from './components/Contact';

const Footer: React.FC = () => (
  <footer className="bg-black border-t border-white/10 py-12 px-6 md:px-12 flex flex-col md:flex-row justify-between items-end gap-8 font-mono text-xs text-white/30">
    <div className="flex flex-col gap-4">
       <div className="text-white font-bold tracking-tighter text-lg">Physical Agent</div>
       <div className="hover:text-white cursor-pointer transition-colors">hello@physicalagent.com</div>
    </div>
    
    <div className="flex gap-6 md:gap-12">
      <span className="hover:text-white cursor-pointer transition-colors">LINKEDIN</span>
      <span className="hover:text-white cursor-pointer transition-colors">X (TWITTER)</span>
      <span className="hover:text-white cursor-pointer transition-colors">YOUTUBE</span>
    </div>
    
    <div>SAN FRANCISCO, CA</div>
  </footer>
);

const App: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const appRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={appRef} 
      className="bg-[#050505] text-neutral-200 min-h-screen relative selection:bg-cyan-500/30 selection:text-cyan-200"
      style={{
        '--x': `${mousePosition.x}px`,
        '--y': `${mousePosition.y}px`,
      } as React.CSSProperties}
    >
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center text-white pointer-events-none mix-blend-difference">
         <div className="font-bold tracking-tighter text-xl pointer-events-auto">Physical Agent</div>
         <div className="hidden md:flex gap-8 font-mono text-xs pointer-events-auto">
            {['PLATFORM', 'SOLUTIONS', 'COMPANY'].map(item => (
               <a key={item} href="#" className="hover:text-cyan-400 transition-colors uppercase tracking-widest">{item}</a>
            ))}
         </div>
         <button className="pointer-events-auto border border-white/30 px-6 py-2 font-mono text-xs hover:bg-white hover:text-black transition-colors rounded-sm uppercase tracking-widest">
            Reserve
         </button>
      </nav>

      {/* Spotlight Overlay (Global) */}
      <div className="fixed inset-0 pointer-events-none z-40 spotlight-mask opacity-40" />

      <main className="relative z-10">
        <Hero />
        <RealWorld />
        <Productivity />
        <PlugAndPlay />
        <Service />
        <PhysicalAI />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;