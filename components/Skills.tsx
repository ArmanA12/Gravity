import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from './Reveal';

const skillsList = [
  "REACT", "NEXT.JS", "TYPESCRIPT", "NODE.JS", "WEBGL", "THREE.JS", 
  "POSTGRESQL", "GRAPHQL", "TAILWIND", "FIGMA", "AWS", "DOCKER"
];

export const Skills: React.FC = React.memo(() => {
  const marqueeItems = useMemo(() => {
    return [...skillsList, ...skillsList, ...skillsList, ...skillsList];
  }, []);

  return (
    <section className="py-24 overflow-hidden bg-black text-white flex flex-col items-start border-b border-white/10">
      <div className="mb-12 px-6 md:px-12 w-full flex justify-start">
        <Reveal width="fit-content">
          <span className="font-mono text-[10px] tracking-widest text-neutral-500 uppercase">Technical Stack</span>
        </Reveal>
      </div>
      
      <div className="relative flex overflow-x-hidden w-full select-none pointer-events-none">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-black to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-black to-transparent z-10"></div>

        <motion.div 
          className="flex whitespace-nowrap gap-16 md:gap-32 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        >
          {marqueeItems.map((skill, i) => (
            <div 
              key={i} 
              className="text-7xl md:text-9xl font-bold tracking-tighter text-transparent"
              style={{ WebkitTextStroke: "1px rgba(255, 255, 255, 0.25)" }}
            >
              {skill}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
});