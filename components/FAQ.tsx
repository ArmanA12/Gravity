import React from 'react';
import { Reveal } from './Reveal';

export const FAQ: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-16 border-t border-white/10 flex flex-col items-start">
       
       <div className="text-left mb-20 w-full flex flex-col items-start">
            <Reveal width="100%">
               <div className="flex flex-col items-start">
                 <span className="font-mono text-xs text-neutral-500 tracking-widest mb-4 block border border-white/10 px-2 py-1 rounded">SUPPORT</span>
                 <h2 className="text-4xl md:text-6xl font-bold mb-8">COMMON<br/>QUESTIONS</h2>
                 <a href="mailto:hello@peter.dev" className="group inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
                    <span className="text-lg underline decoration-1 underline-offset-8 decoration-white/20 group-hover:decoration-white">hello@peter.dev</span>
                 </a>
               </div>
            </Reveal>
       </div>

       <div className="w-full max-w-3xl space-y-4">
             {[
               { q: "What is your tech stack?", a: "I primarily work with React, Next.js, and Node.js. For 3D WebGL experiences, I utilize Three.js and React Three Fiber." },
               { q: "Do you offer design services?", a: "Yes, I provide end-to-end services from UI/UX design in Figma to final development, ensuring a cohesive vision." },
               { q: "What are your rates?", a: "Project-based pricing starts at $2,000. Retainers are available for long-term support at discounted rates." },
               { q: "What is the typical timeline?", a: "A standard corporate website takes 2-4 weeks. Complex web applications typically range from 6-12 weeks." }
             ].map((item, i) => (
               <Reveal key={i} delay={i * 0.1} width="100%">
                 <div className="p-8 border border-white/5 hover:border-white/20 transition-all duration-300 bg-[#080808] rounded-xl text-left group hover:bg-[#0a0a0a]">
                   <h3 className="text-xl font-medium mb-4 text-white tracking-tight group-hover:text-white/90">{item.q}</h3>
                   <p className="text-neutral-400 leading-relaxed font-light max-w-xl mr-auto">{item.a}</p>
                 </div>
               </Reveal>
             ))}
          </div>
    </section>
  );
};