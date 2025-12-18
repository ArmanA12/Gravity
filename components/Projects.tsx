import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Cpu, Layers, Hash, ExternalLink } from 'lucide-react';
import { Reveal } from './Reveal';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "NEURAL NETWORK",
    category: "R&D",
    projectType: "AI System",
    year: "2024",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
    description: "Visualizing deep learning pathways through interactive node mapping and real-time data ingestion streams.",
    techStack: ["Python", "TensorFlow", "React", "D3.js"]
  },
  {
    id: 2,
    title: "ORBITAL FINANCE",
    category: "FINTECH",
    projectType: "SaaS",
    year: "2023",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200",
    description: "High-frequency trading interface designed for institutional investors requiring sub-millisecond data updates.",
    techStack: ["Next.js", "WebSockets", "Rust", "Redis"]
  },
  {
    id: 3,
    title: "VOID ARCHITECT",
    category: "DESIGN",
    projectType: "Web App",
    year: "2023",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1200",
    description: "Generative brutalist structures created through algorithmic noise patterns and procedural mesh generation.",
    techStack: ["Three.js", "GLSL", "React Three Fiber", "Zustand"]
  },
  {
    id: 4,
    title: "MONO EDITOR",
    category: "TOOLING",
    projectType: "SaaS",
    year: "2022",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200",
    description: "A reimagined code editing experience focused on structural precision and extreme keyboard-driven workflows.",
    techStack: ["TypeScript", "Electron", "Node.js", "Tailwind"]
  },
  {
    id: 5,
    title: "AERO SENSE",
    category: "IOT",
    projectType: "Mobile App",
    year: "2022",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200",
    description: "Automotive sensor visualization suite providing real-time telemetry for high-performance racing vehicles.",
    techStack: ["React Native", "Bluetooth LE", "Chart.js", "Firebase"]
  },
  {
    id: 6,
    title: "SILENT MODE",
    category: "AUDIO",
    projectType: "Web3",
    year: "2021",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=1200",
    description: "Web-based synthesizer connected to decentralized audio storage protocols for persistent music creation.",
    techStack: ["Web Audio API", "IPFS", "Solidity", "Ethers.js"]
  }
];

export const Projects: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <>
      {/* Desktop Horizontal Scroll Section */}
      <section ref={targetRef} className="relative h-[400vh] bg-[#050505] hidden md:block border-t border-white/10 z-10">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-24 px-24 items-center">
            
            {/* Title Block */}
            <div className="w-[35vw] shrink-0 flex flex-col justify-center pl-12">
               <Reveal width="fit-content">
                  <div className="w-16 h-1 bg-white mb-8"></div>
               </Reveal>
               <Reveal width="fit-content" delay={0.1}>
                  <h2 className="text-[9vw] leading-[0.8] font-bold tracking-tighter text-white mb-6">
                    VISUAL<br/>ARCHIVE
                  </h2>
               </Reveal>
               <Reveal width="fit-content" delay={0.2}>
                  <p className="font-mono text-sm text-neutral-500 max-w-sm leading-relaxed">
                    A multi-dimensional archive of high-performance digital systems and architectural experiments.
                  </p>
               </Reveal>
            </div>

            {/* Cards */}
            {projects.map((project, index) => (
              <div 
                key={project.id} 
                className="relative w-[45vw] h-[70vh] shrink-0 bg-black grayscale group border border-white/5 overflow-hidden cursor-none"
              >
                 <div className="w-full h-full overflow-hidden relative">
                    <motion.img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform transition-all duration-1000 ease-[0.16,1,0.3,1] group-hover:scale-105 group-hover:opacity-40"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/80 transition-colors duration-500"></div>
                 </div>
                 
                 {/* Static Info (Visible initially) */}
                 <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-5 transition-opacity duration-500">
                    <span className="font-mono text-8xl font-bold text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.5)" }}>
                       0{index + 1}
                    </span>
                 </div>

                 <div className="absolute bottom-0 left-0 w-full p-10 z-10">
                    <div className="flex justify-between items-end mb-4">
                       <div className="flex flex-col items-start gap-1">
                          <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.4em]">{project.category}</span>
                          <h3 className="text-5xl font-bold tracking-tight text-white transition-transform duration-700 group-hover:-translate-y-2">{project.title}</h3>
                       </div>
                       <a 
                         href={project.link}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="w-16 h-16 border border-white/20 bg-white text-black flex items-center justify-center rounded-sm opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 hover:bg-black hover:text-white hover:border-white"
                       >
                          <ArrowUpRight size={28} />
                       </a>
                    </div>

                    {/* Animated Reveal Info */}
                    <div className="overflow-hidden">
                       <div className="flex flex-col gap-6 max-h-0 group-hover:max-h-[400px] transition-all duration-1000 ease-[0.16,1,0.3,1] opacity-0 group-hover:opacity-100">
                          
                          {/* Description */}
                          <p className="text-neutral-400 text-sm leading-relaxed max-w-md border-l-2 border-white/20 pl-4 py-1 italic">
                            {project.description}
                          </p>

                          {/* Tech Stack & Type Meta */}
                          <div className="flex flex-wrap items-center justify-between gap-4">
                             <div className="flex flex-wrap gap-x-8 gap-y-4">
                               <div className="flex flex-col gap-2">
                                  <span className="font-mono text-[8px] text-neutral-600 uppercase tracking-widest flex items-center gap-2">
                                     <Layers size={10} /> SYSTEM_TYPE
                                  </span>
                                  <span className="font-mono text-[10px] text-white uppercase tracking-[0.2em] px-2 py-0.5 border border-white/10 bg-white/5">
                                     {project.projectType}
                                  </span>
                               </div>

                               <div className="flex flex-col gap-2">
                                  <span className="font-mono text-[8px] text-neutral-600 uppercase tracking-widest flex items-center gap-2">
                                     <Cpu size={10} /> CORE_STACK
                                  </span>
                                  <div className="flex gap-2">
                                     {project.techStack?.map((tech, i) => (
                                        <span key={i} className="font-mono text-[9px] text-neutral-400 border-b border-white/10 pb-0.5">
                                           {tech}
                                        </span>
                                     ))}
                                  </div>
                               </div>
                             </div>

                             {/* Dedicated Go Live Button */}
                             <a 
                               href={project.link}
                               target="_blank"
                               rel="noopener noreferrer"
                               className="flex items-center gap-3 px-6 py-3 border border-white/10 hover:border-white bg-white/5 hover:bg-white text-white hover:text-black transition-all duration-500 group/btn"
                             >
                                <span className="font-mono text-[10px] font-black tracking-[0.3em] uppercase">LIVE_PREVIEW</span>
                                <ExternalLink size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                             </a>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            ))}
            
            {/* End Spacer */}
            <div className="w-[30vw] shrink-0 flex items-center justify-center">
                 <div className="group relative w-64 h-64 border border-white/10 flex flex-col items-center justify-center overflow-hidden hover:border-white transition-all duration-700 cursor-none">
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]" />
                    <span className="relative z-10 font-mono text-[10px] font-black tracking-[0.4em] text-white group-hover:text-black transition-colors duration-700">EXPLORE_ALL</span>
                    <Hash size={16} className="relative z-10 mt-4 text-white/20 group-hover:text-black/20" />
                 </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* Mobile Vertical List */}
      <section className="md:hidden py-24 px-6 bg-[#050505] border-t border-white/10">
         <Reveal width="100%">
            <div className="mb-16">
               <h2 className="text-6xl font-bold leading-[0.8] tracking-tighter text-white">VISUAL<br/>ARCHIVE</h2>
            </div>
         </Reveal>
         <div className="flex flex-col gap-24">
            {projects.map((project, index) => (
               <Reveal key={project.id} width="100%">
                  <div className="flex flex-col gap-6">
                     <div className="aspect-[3/4] w-full bg-neutral-900 border border-white/10 overflow-hidden relative">
                        <img src={project.image} className="w-full h-full object-cover grayscale brightness-75" alt={project.title} />
                        <div className="absolute top-4 right-4 font-mono text-5xl font-bold text-white/10">0{index + 1}</div>
                        <a 
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute bottom-4 right-4 w-12 h-12 bg-white flex items-center justify-center text-black"
                        >
                           <ArrowUpRight size={20} />
                        </a>
                     </div>
                     
                     <div className="flex flex-col gap-4 border-b border-white/10 pb-8">
                        <div className="flex justify-between items-start">
                           <div className="flex flex-col">
                              <span className="font-mono text-[10px] text-neutral-500 mb-1 tracking-widest uppercase">{project.category} — {project.projectType}</span>
                              <h3 className="text-4xl font-bold text-white tracking-tighter">{project.title}</h3>
                           </div>
                        </div>

                        <p className="text-neutral-500 text-sm leading-relaxed italic">
                           {project.description}
                        </p>

                        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
                           {project.techStack?.map((tech, i) => (
                              <span key={i} className="font-mono text-[10px] text-neutral-400 bg-white/5 px-2 py-0.5">
                                 {tech}
                              </span>
                           ))}
                        </div>

                        <a 
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 flex items-center justify-center gap-3 w-full py-4 border border-white text-white font-mono text-[10px] tracking-[0.4em] uppercase"
                        >
                           LIVE_DEPLOYMENT
                        </a>
                     </div>
                  </div>
               </Reveal>
            ))}
         </div>
      </section>
    </>
  );
};