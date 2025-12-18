import React from 'react';
import { Reveal } from './Reveal';

export const Footer: React.FC = () => {
  return (
    <footer className="p-6 md:p-12 flex flex-col items-start text-left bg-[#050505] text-white border-t border-white/10 gap-8">
      <div className="flex flex-col items-start">
         <Reveal width="fit-content">
           <h2 className="text-5xl md:text-9xl font-bold tracking-tighter mb-4 text-left">PETER.DEV</h2>
         </Reveal>
         <Reveal width="fit-content" delay={0.1}>
           <p className="font-mono text-xs text-neutral-600 tracking-widest text-left">© 2024 ALL RIGHTS RESERVED</p>
         </Reveal>
      </div>
      <div className="flex flex-col items-start">
         <Reveal width="fit-content" delay={0.2}>
           <p className="font-mono text-[10px] text-neutral-600 uppercase tracking-widest mb-1 text-left">Local Time: San Francisco</p>
           <p className="font-mono text-xs text-neutral-400 text-left">ENGINEERED WITH REACT & THREE.JS</p>
         </Reveal>
      </div>
    </footer>
  );
};