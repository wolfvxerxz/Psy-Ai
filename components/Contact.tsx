import React from 'react';
import { Section, MagneticButton, Reveal } from './UI';

export const Contact: React.FC = () => {
  return (
    <Section className="bg-[#050505] min-h-[80vh] flex flex-col justify-center border-t border-white/5">
      <div className="max-w-3xl mx-auto w-full">
        <Reveal>
          <h2 className="text-5xl md:text-7xl font-light mb-12 text-white leading-tight">
            Join our <br/>
            <span className="text-white/30">Early Access.</span>
          </h2>
        </Reveal>
        
        <p className="text-white/50 mb-12 text-lg font-light">
           See what humanoids can do for your business.
        </p>

        <form className="space-y-12">
          <div className="group relative">
            <label className="block font-mono text-xs text-white/40 mb-2 uppercase">Organization</label>
            <input 
              type="text" 
              className="w-full bg-transparent border-b border-white/20 py-4 text-2xl md:text-3xl text-white focus:outline-none focus:border-cyan-500 transition-colors font-light placeholder:text-white/10"
              placeholder="Enter organization name" 
            />
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-500 group-focus-within:w-full transition-all duration-500"></div>
          </div>

          <div className="group relative">
            <label className="block font-mono text-xs text-white/40 mb-2 uppercase">Email Protocol</label>
            <input 
              type="email" 
              className="w-full bg-transparent border-b border-white/20 py-4 text-2xl md:text-3xl text-white focus:outline-none focus:border-cyan-500 transition-colors font-light placeholder:text-white/10"
              placeholder="name@company.com" 
            />
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-500 group-focus-within:w-full transition-all duration-500"></div>
          </div>

          <div className="pt-12">
            <MagneticButton className="w-full md:w-auto">REQUEST DEPLOYMENT</MagneticButton>
          </div>
        </form>
      </div>
    </Section>
  );
};