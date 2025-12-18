import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { ArrowUpRight, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  { 
    id: "01",
    title: "ENGINEERING", 
    price: "STARTING AT 5K", 
    desc: "Full-cycle web application development. I build scalable, fault-tolerant systems using modern architecture.",
    capabilities: ["React / Next.js", "WebGL / Three.js", "Node.js Backend", "System Architecture"]
  },
  { 
    id: "02", 
    title: "DESIGN", 
    price: "STARTING AT 3K", 
    desc: "User-centric interface design focused on micro-interactions and brutalist aesthetics.",
    capabilities: ["UI / UX Design", "Design Systems", "Prototyping", "Motion Design"]
  },
  { 
    id: "03", 
    title: "ADVISORY", 
    price: "STARTING AT 2K", 
    desc: "Technical consultation for startups. Code audits, performance optimization, and stack selection.",
    capabilities: ["Code Review", "Performance Audit", "Tech Stack Strategy", "Team Mentoring"]
  }
];

export const Services: React.FC = () => {
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  return (
    <section className="py-32 px-6 md:px-16 border-t border-white/10 flex flex-col items-start bg-[#050505]">
      
      {/* Section Header */}
      <div className="w-full flex justify-between items-end mb-24 text-left">
        <Reveal width="70%">
          <div className="flex flex-col items-start">
            <h2 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6 leading-[0.8]">
              OUR<br/>OFFERINGS
            </h2>
            <p className="text-neutral-500 max-w-md text-lg leading-relaxed font-light">
              Bespoke digital solutions for ambitious brands. Precision engineering meets avant-garde design.
            </p>
          </div>
        </Reveal>
        
        <Reveal width="fit-content" delay={0.2}>
          <div className="hidden md:flex flex-col items-end text-right">
             <span className="font-mono text-xs text-neutral-500 mb-1">CURRENT AVAILABILITY</span>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="font-mono text-sm text-white tracking-widest">LIMITED SPOTS Q4</span>
             </div>
          </div>
        </Reveal>
      </div>

      {/* Interactive Service List */}
      <div className="w-full flex flex-col">
         {services.map((service, index) => (
           <div 
             key={service.id}
             onMouseEnter={() => setHoveredService(service.id)}
             onMouseLeave={() => setHoveredService(null)}
             className="relative group border-t border-white/20 transition-colors duration-500 hover:z-10"
           >
              {/* Animated Background Curtain */}
              <div className="absolute inset-0 bg-white origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[0.22,1,0.36,1] -z-10" />

              <Reveal width="100%" delay={index * 0.1}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-16 md:py-20 items-start px-2">
                  
                  {/* Column 1: ID */}
                  <div className="md:col-span-2 flex flex-col justify-between h-full">
                    <span className="font-mono text-xs md:text-sm text-neutral-500 group-hover:text-black/60 transition-colors duration-500">
                      ({service.id})
                    </span>
                  </div>

                  {/* Column 2: Title */}
                  <div className="md:col-span-5 flex flex-col items-start">
                    <h3 className="text-5xl md:text-7xl font-bold tracking-tighter text-white group-hover:text-black transition-colors duration-500 mb-6">
                      {service.title}
                    </h3>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {service.capabilities.map((cap, i) => (
                        <span 
                          key={i} 
                          className="font-mono text-[10px] md:text-xs uppercase tracking-wider text-neutral-500 group-hover:text-black/70 border border-transparent group-hover:border-black/10 px-2 py-1 rounded-full transition-all duration-500"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: Description & Price */}
                  <div className="md:col-span-4 flex flex-col gap-8 md:pt-4">
                    <p className="text-neutral-400 group-hover:text-black/80 font-light leading-relaxed transition-colors duration-500 max-w-xs">
                      {service.desc}
                    </p>
                    <div className="flex flex-col items-start">
                      <span className="font-mono text-[10px] uppercase text-neutral-600 group-hover:text-black/50 mb-1">Base Investment</span>
                      <span className="font-mono text-sm text-white group-hover:text-black transition-colors duration-500">{service.price}</span>
                    </div>
                  </div>

                  {/* Column 4: Action Icon */}
                  <div className="md:col-span-1 flex justify-end md:pt-4">
                    <div className="w-12 h-12 rounded-full border border-white/20 group-hover:border-black/20 flex items-center justify-center transition-colors duration-500">
                      <ArrowUpRight className="text-white group-hover:text-black group-hover:rotate-45 transition-all duration-500" size={20} />
                    </div>
                  </div>

                </div>
              </Reveal>
           </div>
         ))}
         
         {/* Closing Border */}
         <div className="w-full h-px bg-white/20" />
      </div>
    </section>
  );
};