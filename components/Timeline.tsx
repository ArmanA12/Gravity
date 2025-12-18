import React, { useState, useMemo } from 'react';
import { Reveal } from './Reveal';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

interface Job {
  id: string;
  year: string;
  role: string;
  company: string;
  desc: string;
  tags: string[];
}

const historyData: Job[] = [
  { 
    id: "01",
    year: "2024 — PRES", 
    role: "LEAD ENGINEER", 
    company: "TECHFLOW SYSTEMS", 
    desc: "Architecting high-performance microservices for a global e-commerce platform. Managing a squad of 5 senior engineers and overseeing cloud infrastructure migration.",
    tags: ["System Architecture", "Go", "Kubernetes", "AWS"]
  },
  { 
    id: "02",
    year: "2022 — 2024", 
    role: "SENIOR DEVELOPER", 
    company: "CREATIVE AGENCY", 
    desc: "Spearheaded the development of award-winning WebGL campaigns for Fortune 500 clients. Optimized 3D rendering pipelines and reduced load times by 40%.",
    tags: ["WebGL", "Three.js", "React", "Shader Programming"]
  },
  { 
    id: "03",
    year: "2021 — 2022", 
    role: "FULL STACK ENG", 
    company: "STARTUP INC.", 
    desc: "Early employee #4. Built the MVP from scratch using Next.js and Supabase. Implemented real-time collaboration features and payment processing.",
    tags: ["Full Stack", "Next.js", "Supabase", "Stripe"]
  },
  { 
    id: "04",
    year: "2020 — 2021", 
    role: "JUNIOR DEV", 
    company: "FREELANCE", 
    desc: "Delivered 15+ custom websites for local businesses. Specialized in headless CMS integrations and performant frontend animations.",
    tags: ["Frontend", "CMS", "Animation", "Shopify"]
  },
];

export const Timeline: React.FC = React.memo(() => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const history = useMemo(() => historyData, []);

  return (
    <section className="py-32 px-6 md:px-16 border-t border-white/10 flex flex-col items-start bg-[#050505] min-h-screen">
      <div className="w-full flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <Reveal width="fit-content">
           <div className="flex flex-col items-start text-left">
             <span className="font-mono text-xs text-neutral-500 mb-4 tracking-widest uppercase border border-white/10 px-2 py-1 rounded">Experience Log</span>
             <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.8]">CAREER<br/>HISTORY</h2>
           </div>
        </Reveal>
        
        <Reveal width="fit-content" delay={0.2}>
          <a href="/resume.pdf" className="group flex items-center gap-3 border-b border-white/30 pb-1 hover:border-white transition-colors cursor-none">
            <span className="font-mono text-xs uppercase tracking-widest">Download Full Résumé</span>
            <Download size={14} className="group-hover:translate-y-1 transition-transform duration-300" />
          </a>
        </Reveal>
      </div>

      <div className="w-full flex flex-col border-t border-white/20">
         {history.map((job) => (
           <div 
             key={job.id}
             onMouseEnter={() => setHoveredId(job.id)}
             onMouseLeave={() => setHoveredId(null)}
             className="relative group border-b border-white/20 transition-all duration-500 cursor-none"
           >
              <div className="absolute inset-0 bg-white origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[0.22,1,0.36,1]" />

              <div className="relative z-10 py-12 px-2 w-full">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-0">
                   <div className="flex items-center gap-8 w-full md:w-1/4">
                      <span className="font-mono text-xs text-neutral-600 group-hover:text-black/50 transition-colors duration-500">
                        {job.id}
                      </span>
                      <span className="font-mono text-sm md:text-base text-neutral-400 group-hover:text-black font-bold transition-colors duration-500">
                        {job.year}
                      </span>
                   </div>
                   <div className="w-full md:w-2/4 flex flex-col items-start">
                      <h3 className="text-3xl md:text-5xl font-medium tracking-tight text-white group-hover:text-black transition-colors duration-500">
                        {job.role}
                      </h3>
                   </div>
                   <div className="w-full md:w-1/4 flex justify-start md:justify-end items-center gap-4">
                      <span className="font-mono text-xs md:text-sm uppercase tracking-widest text-neutral-500 group-hover:text-black/70 transition-colors duration-500">
                        @{job.company}
                      </span>
                      <ArrowRight className="hidden md:block opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-black" size={18} />
                   </div>
                </div>

                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ 
                    height: hoveredId === job.id ? "auto" : 0,
                    opacity: hoveredId === job.id ? 1 : 0
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                   <div className="pt-8 md:pt-12 grid grid-cols-1 md:grid-cols-4 gap-8">
                      <div className="hidden md:block"></div>
                      <div className="md:col-span-2">
                         <p className="text-neutral-400 group-hover:text-black/80 text-lg font-light leading-relaxed transition-colors duration-500 text-left">
                           {job.desc}
                         </p>
                      </div>
                      <div className="md:col-span-1 flex flex-wrap gap-2 content-start justify-end">
                         {job.tags.map((tag, i) => (
                           <span 
                             key={i} 
                             className="font-mono text-[10px] uppercase border border-white/20 group-hover:border-black/20 text-neutral-500 group-hover:text-black/70 px-2 py-1 rounded-full whitespace-nowrap transition-colors duration-500"
                           >
                             {tag}
                           </span>
                         ))}
                      </div>
                   </div>
                </motion.div>
              </div>
           </div>
         ))}
      </div>
    </section>
  );
});