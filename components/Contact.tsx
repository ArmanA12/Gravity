import React from 'react';
import { Reveal } from './Reveal';

export const Contact: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-16  flex flex-col items-start relative overflow-hidden">
      {/* HUD Background Element */}
      <div className="absolute top-20 right-10  font-mono text-[10vw] font-black pointer-events-none select-none">
        FUSION_CMD
      </div>

      <Reveal width="100%">
        <div className="relative mb-24 overflow-hidden group  rounded-sm">
          {/* Futuristic Abstract Video Background */}
          <video
            className="absolute inset-0 w-full h-full object-cover grayscale contrast-[1.8] brightness-125 pointer-events-none"
            src="https://videocdn.cdnpk.net/videos/21e90cee-68b7-464d-bad3-cbf6f82f169f/horizontal/previews/clear/large.mp4?token=exp=1766042596~hmac=ebfd6d45ebf01d80828035159d2c5a228fda9bff35b66cba97705db54d79a6ba"
            autoPlay
            loop
            muted
            playsInline
          />
          
          {/* Masking Layer: Multiply Blend Mode
              White text reveals video, Black background hides it. */}
          <div className="relative z-10 bg-black mix-blend-multiply">
            <h2 className="text-[12vw] font-bold leading-[0.8] tracking-tighter text-white py-10 px-4 md:px-8 select-none transition-transform duration-700 group-hover:scale-[1.02]">
              LET'S WORK<br/>TOGETHER
            </h2>
          </div>
          
          {/* Subtle Decorative HUD Elements */}
          <div className="absolute top-4 right-6 flex flex-col items-end gap-1 z-20 pointer-events-none opacity-40">
            <span className="font-mono text-[8px] tracking-[1em] text-white uppercase">SIGNAL_STRENGTH: MAX</span>
            <div className="flex gap-0.5">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="w-2 h-[2px] bg-white"></div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 relative z-10">
         <div className="order-2 md:order-1 flex flex-col w-full">
           <Reveal delay={0.3} width="100%">
             <form className="space-y-10 w-full flex flex-col items-start">
                <div className="group w-full relative">
                   <input 
                     type="text" 
                     placeholder="IDENTIFICATION" 
                     className="w-full bg-transparent border-b border-white/10 py-6 text-2xl focus:outline-none focus:border-white transition-all duration-500 placeholder:text-neutral-800 text-white font-light text-left tracking-tight" 
                   />
                   <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-700 group-focus-within:w-full" />
                </div>
                <div className="group w-full relative">
                   <input 
                     type="email" 
                     placeholder="COMMUNICATION_ENDPOINT" 
                     className="w-full bg-transparent border-b border-white/10 py-6 text-2xl focus:outline-none focus:border-white transition-all duration-500 placeholder:text-neutral-800 text-white font-light text-left tracking-tight" 
                   />
                   <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-700 group-focus-within:w-full" />
                </div>
                <div className="group w-full relative">
                   <textarea 
                     placeholder="TRANSMISSION_DETAILS" 
                     rows={3} 
                     className="w-full bg-transparent border-b border-white/10 py-6 text-2xl focus:outline-none focus:border-white transition-all duration-500 placeholder:text-neutral-800 resize-none text-white font-light text-left tracking-tight" 
                   />
                   <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-700 group-focus-within:w-full" />
                </div>
                <button className="group relative w-full md:w-auto px-16 bg-white text-black py-8 font-black tracking-[0.4em] uppercase hover:bg-black hover:text-white transition-all duration-700 text-[11px] rounded-sm border border-white overflow-hidden">
                  <span className="relative z-10">ESTABLISH_CONNECTION</span>
                  <div className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
                </button>
             </form>
           </Reveal>
         </div>

         <div className="order-1 md:order-2 space-y-16 text-left flex flex-col items-start">
            <Reveal delay={0.1} width="100%">
              <div className="border-t border-white/10 pt-10 w-full flex flex-col items-start">
                 <span className="block font-mono text-[10px] text-neutral-600 mb-6 tracking-[0.9em] uppercase">PRIMARY_COMMS</span>
                 <a href="mailto:hello@peter.dev" className="text-3xl md:text-5xl font-medium hover:text-neutral-500 transition-colors tracking-tighter">hello@peter.dev</a>
              </div>
            </Reveal>
            <Reveal delay={0.2} width="100%">
              <div className="border-t border-white/10 pt-10 w-full flex flex-col items-start">
                 <span className="block font-mono text-[10px] text-neutral-600 mb-8 tracking-[0.9em] uppercase">ACTIVE_NODES</span>
                 <div className="flex flex-col gap-6 text-xl font-medium text-neutral-400 items-start">
                    <a href="#" className="group hover:text-white hover:translate-x-4 transition-all duration-500 flex items-center gap-6">
                      <span className="text-[10px] font-mono text-neutral-700 group-hover:text-white">01</span> TWITTER / X
                    </a>
                    <a href="#" className="group hover:text-white hover:translate-x-4 transition-all duration-500 flex items-center gap-6">
                      <span className="text-[10px] font-mono text-neutral-700 group-hover:text-white">02</span> LINKEDIN
                    </a>
                    <a href="#" className="group hover:text-white hover:translate-x-4 transition-all duration-500 flex items-center gap-6">
                      <span className="text-[10px] font-mono text-neutral-700 group-hover:text-white">03</span> GITHUB
                    </a>
                 </div>
              </div>
            </Reveal>
         </div>
      </div>
    </section>
  );
};