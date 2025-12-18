import React, { useState, useMemo, useCallback } from 'react';
import { Reveal } from './Reveal';
import { Project } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Cpu, Layers } from 'lucide-react';

const projectsData: Project[] = [
  {
    id: 1,
    title: "BEE2BEE PLATFORM",
    category: "Fullstack / 2024",
    projectType: "Web App",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    description: "Digital exhibition platform for B2B networking. Streamlined vendor-client connections through high-fidelity visual catalogs.",
    techStack: ["Next.js", "PostgreSQL", "Tailwind", "Prisma"],
    featured: true
  },
  {
    id: 2,
    title: "TAX PERTION",
    category: "Frontend / 2023",
    projectType: "SaaS",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=800",
    description: "Automated tax calculation engine for enterprise. Built to handle complex cross-border compliance with millisecond precision.",
    techStack: ["React", "D3.js", "Node.js", "AWS"],
    featured: true
  },
  {
    id: 3,
    title: "CORE ENGINE",
    category: "Systems / 2023",
    projectType: "AI System",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    description: "Custom WebGL documentation and framework. A developer-first platform for high-performance 3D visualization.",
    techStack: ["Three.js", "WebGL", "TypeScript", "Rust"],
    featured: false
  },
  {
    id: 4,
    title: "VOID DASHBOARD",
    category: "Branding / 2022",
    projectType: "Web App",
    link: "https://github.com",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    description: "Real-time analytics for digital assets. Monochromatic interface prioritizing clarity and data density for pro traders.",
    techStack: ["Vue.js", "Chart.js", "Firebase", "Vite"],
    featured: false
  }
];

export const Work: React.FC = React.memo(() => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const projects = useMemo(() => projectsData, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  return (
    <section className="py-40 px-8 md:px-20 relative min-h-screen bg-transparent" onMouseMove={handleMouseMove}>
      
      {/* Floating Cursor Preview - Kept for high-end feel */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 hidden md:block">
         <AnimatePresence>
            {hoveredProject && (
              <motion.div 
                key={hoveredProject}
                initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
                animate={{ 
                  opacity: 0.8, 
                  scale: 1, 
                  rotate: 0,
                  x: mousePos.x + 50,
                  y: mousePos.y - 120
                }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-[350px] aspect-video overflow-hidden rounded-sm bg-black border border-white/20 shadow-[0_0_50px_rgba(255,255,255,0.05)]"
              >
                <img 
                   src={projects.find(p => p.id === hoveredProject)?.image}
                   className="w-full h-full object-cover grayscale contrast-125 brightness-75"
                   alt="Preview"
                />
              </motion.div>
            )}
         </AnimatePresence>
      </div>

      <div className="mb-40 flex flex-col items-start">
        <Reveal width="fit-content">
          <span className="font-mono text-[10px] tracking-[0.6em] text-neutral-500 uppercase mb-8 block">Project_Index</span>
          <h2 className="text-7xl md:text-[10rem] font-black tracking-[-0.05em] leading-[0.8] text-white">
            CHOSEN<br/><span className="text-neutral-800">ARTIFACTS</span>
          </h2>
        </Reveal>
      </div>

      <div className="flex flex-col w-full" onMouseLeave={() => setHoveredProject(null)}>
        {projects.map((project, index) => (
          <div 
            key={project.id}
            onMouseEnter={() => setHoveredProject(project.id)}
            className={`group relative border-b border-white/5 py-14 flex flex-col items-start cursor-none transition-all  duration-700 ${hoveredProject && hoveredProject !== project.id ? 'opacity-20' : 'opacity-100'}`}
          >
             <div className="flex backdrop-blur-sm flex-col md:flex-row w-full justify-between items-center gap-10 relative z-10">
               <div className="flex items-center gap-12">
                 <span className="font-mono text-xs text-neutral-600 group-hover:text-white transition-colors duration-500">0{index + 1}</span>
                 <h3 className="text-5xl md:text-6xl font-bold tracking-tighter group-hover:translate-x-10 transition-transform duration-1000 ease-[0.16,1,0.3,1] uppercase text-white">
                   {project.title}
                 </h3>
               </div>
               
               <div className="flex items-center gap-10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500 group-hover:text-white transition-colors duration-500">{project.category}</span>
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-500 group-hover:rotate-45"
                  >
                    <ArrowUpRight size={20} />
                  </a>
               </div>
             </div>

             {/* Animated Reveal HUD Content */}
             <div className="w-full overflow-hidden transition-all duration-700 ease-[0.16,1,0.3,1]">
                <div className="max-h-0 group-hover:max-h-[300px] opacity-0 group-hover:opacity-100 transition-all duration-1000 ease-[0.16,1,0.3,1] flex flex-col items-start gap-10 mt-8 pl-14 md:pl-24">
                   
                   <div className="flex flex-col md:flex-row items-start md:items-end gap-12 w-full">
                      {/* Description Area */}
                      <div className="max-w-xl">
                        <p className="text-xl text-neutral-400 font-light leading-relaxed border-l border-white/20 pl-6 py-1 italic">
                          {project.description}
                        </p>
                      </div>

                      {/* Meta & Live Action */}
                      <div className="flex flex-wrap items-center gap-8 md:ml-auto">
                         <div className="flex flex-col gap-2">
                            <span className="font-mono text-[8px] text-neutral-600 uppercase tracking-widest flex items-center gap-2">
                               <Layers size={10} /> PROJECT_TYPE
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

                         <a 
                           href={project.link}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="flex items-center gap-3 px-8 py-4 border border-white bg-white text-black hover:bg-black hover:text-white transition-all duration-500 group/btn rounded-sm"
                         >
                            <span className="font-mono text-[10px] font-black tracking-[0.3em] uppercase">LIVE_ACCESS</span>
                            <ExternalLink size={14} className="group-hover/btn:scale-110 transition-transform" />
                         </a>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        ))}
      </div>
    </section>
  );
});