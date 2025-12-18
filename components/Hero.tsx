import React, { useState, useEffect, useRef } from 'react';
import { Reveal } from './Reveal';
import { ArrowDown, Scan, Command, Activity, Zap, Globe, Hash } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

export const Hero: React.FC = () => {
  const [time, setTime] = useState("");
  const { scrollY } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 25 });

  const y1 = useTransform(scrollY, [0, 800], [0, 100]);
  const y2 = useTransform(scrollY, [0, 800], [0, -60]);
  const textOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    const timer = setInterval(updateTime, 1000);
    updateTime();

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const moveX = (clientX - window.innerWidth / 2) / 45;
      const moveY = (clientY - window.innerHeight / 2) / 45;
      mouseX.set(moveX);
      mouseY.set(moveY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      clearInterval(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <section 
      ref={containerRef}
      className="h-screen max-h-screen flex flex-col justify-between p-6 md:p-8 lg:p-10 relative bg-transparent select-none overflow-hidden"
    >
      {/* HUD System Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      {/* Header HUD - Reduced top margin for laptops */}
      <motion.div 
        style={{ x: useTransform(smoothX, (v) => v * 0.2), y: useTransform(smoothY, (v) => v * 0.2) }}
        className="flex justify-between items-start z-20 w-full relative pt-2"
      >
        <Reveal width="fit-content">
           <div className="flex flex-col items-start gap-2 md:gap-4">
             <div className="flex items-center gap-3">
                <div className="w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]"></div>
                <h2 className="font-bold text-[8px] md:text-[9px] tracking-[1em] uppercase font-mono text-white/80">GEN_03_STABLE</h2>
             </div>
             <div className="flex flex-col gap-1 text-neutral-600 font-mono text-[7px] uppercase tracking-[0.4em]">
                <span className="flex items-center gap-2"><Activity size={8} /> SYS_SYNC: 99.9%</span>
                <span className="flex items-center gap-2 text-white/40"><Scan size={8} /> MAPPING_COORDS_ACTIVE</span>
             </div>
           </div>
        </Reveal>

        <Reveal width="fit-content" delay={0.2}>
           <div className="flex flex-col items-end">
             <div className="font-mono text-xl md:text-3xl lg:text-4xl tracking-[-0.05em] tabular-nums text-white flex items-center gap-3">
               <span className="hidden md:block text-[8px] text-neutral-600 font-mono tracking-[0.6em] uppercase">TIMECODE</span>
               {time}
             </div>
             <div className="w-full h-[1px] bg-white/10 mt-1"></div>
           </div>
        </Reveal>
      </motion.div>

      {/* Central Branding - Optimized for Viewport Height */}
      <motion.div 
        style={{ opacity: textOpacity }}
        className="relative z-10 flex-1 flex flex-col justify-center items-center w-full mix-blend-difference pointer-events-none min-h-0"
      >
        <div className="flex flex-col items-center justify-center w-full max-w-[90rem]">
          <Reveal width="100%" duration={1.5}>
            <motion.h1 
              style={{ y: y1 }} 
              className="text-[14vw] leading-[0.8] font-black tracking-[-0.08em] text-white whitespace-nowrap text-center select-none"
            >
              DIGITAL
            </motion.h1>
          </Reveal>
          
          <div className="flex items-center gap-6 md:gap-10 w-full max-w-xl my-4 md:my-8 opacity-20">
            <div className="h-px flex-1 bg-white"></div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
              <Command size={14} className="text-white" />
            </motion.div>
            <div className="h-px flex-1 bg-white"></div>
          </div>

          <Reveal width="100%" duration={1.5} delay={0.2}>
            <motion.h1 
              className="text-[14vw] leading-[0.8] font-black tracking-[-0.08em] text-transparent whitespace-nowrap text-center select-none" 
              style={{ y: y2, WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}
            >
              CREATOR
            </motion.h1>
          </Reveal>
        </div>
      </motion.div>

      {/* Footer Interface - Stacked on mobile, side-by-side on laptop */}
      <motion.div 
        style={{ x: useTransform(smoothX, (v) => v * -0.2), y: useTransform(smoothY, (v) => v * -0.2) }}
        className="flex flex-row items-end justify-between w-full z-20 gap-4 relative pb-2 md:pb-4"
      >
         {/* Manifesto (Left) */}
         <div className="flex flex-col items-start gap-3 max-w-[40%] md:max-w-xl text-left">
           <Reveal delay={0.4} width="fit-content">
             <div className="flex flex-col gap-2 md:gap-3">
               <div className="flex items-center gap-2">
                  <Hash size={10} className="text-white/20" />
                  <span className="font-mono text-[7px] md:text-[8px] uppercase tracking-[0.6em] text-neutral-500 font-bold">ALPHA_UNIT_MANIFESTO</span>
               </div>
               <p className="text-sm md:text-xl lg:text-2xl text-white font-light leading-[1.1] tracking-tighter">
                 Developing high performance digital architecture with <span className="text-neutral-500">absolute structural precision.</span>
               </p>
             </div>
           </Reveal>
         </div>

         {/* Right Cluster */}
         <div className="flex items-end gap-6 md:gap-12 -ml-20">
           
           {/* Online Status - Scaled down for laptops */}
           <Reveal delay={0.5} width="fit-content">
              <div className="hidden sm:flex items-center gap-4 p-2">
                 <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                    <motion.div 
                       animate={{ rotate: 360 }}
                       transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                       className="absolute inset-0 border border-green-500/20 rounded-full"
                    />
                    <Globe size={14} className="text-green-400 animate-pulse" />
                 </div>
                 
                 <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                       <div className="w-1 h-1 bg-green-500 rounded-full shadow-[0_0_8px_#22c55e]"></div>
                       <span className="font-mono text-[8px] text-green-400 font-black tracking-[0.2em] uppercase">LIVE_NODE</span>
                    </div>
                    
                    <div className="flex gap-0.5 items-end h-2">
                       {[...Array(6)].map((_, i) => (
                         <motion.div 
                           key={i}
                           animate={{ height: [2, Math.random() * 8 + 2, 2] }}
                           transition={{ repeat: Infinity, duration: 1 + Math.random(), delay: i * 0.1 }}
                           className="w-1 bg-green-500/40"
                         />
                       ))}
                    </div>
                 </div>
              </div>
           </Reveal>

           {/* Descent Widget - Optimized Size */}
           <Reveal delay={0.6} width="fit-content">
              <div className="flex flex-col items-end gap-3 md:gap-4">
                <div className="hidden lg:flex flex-col items-end gap-0.5 opacity-20 font-mono text-[6px] tracking-widest text-white uppercase">
                    <span>COORD_XY: {mouseX.get().toFixed(0)}, {mouseY.get().toFixed(0)}</span>
                </div>
                <button 
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group relative w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-white flex flex-col items-center justify-center hover:bg-black transition-all duration-500 cursor-pointer border border-white"
                >
                    <ArrowDown size={20} className="text-black group-hover:text-white group-hover:translate-y-2 transition-all duration-500 mb-1" />
                    <span className="font-mono text-[7px] md:text-[8px] font-black uppercase tracking-[0.3em] text-black group-hover:text-white">DESCENT</span>
                    
                    <div className="absolute top-1 left-1 w-1 h-1 border-t border-l border-black group-hover:border-white"></div>
                    <div className="absolute bottom-1 right-1 w-1 h-1 border-b border-r border-black group-hover:border-white"></div>
                </button>
              </div>
           </Reveal>
         </div>
      </motion.div>
    </section>
  );
};