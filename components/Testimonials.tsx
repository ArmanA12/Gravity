import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

const testimonials = [
  {
    text: "Exceptional code quality and attention to detail. The project was delivered ahead of schedule.",
    author: "Sarah Chen",
    role: "CTO @ Nexus",
    project: "E-Commerce Platform"
  },
  {
    text: "Peter translated our vague requirements into a robust, scalable system. Highly recommended.",
    author: "Michael Ross",
    role: "Founder @ Stark",
    project: "SaaS Dashboard"
  },
  {
    text: "The WebGL implementation completely transformed our brand's digital presence. A true master of his craft.",
    author: "Elena Vos",
    role: "Director @ ArtFlow",
    project: "Interactive Experience"
  },
  {
    text: "Reliable, communicative, and technically brilliant. Solved complex performance bottlenecks we struggled with for months.",
    author: "David Kim",
    role: "Product Lead @ FinTech",
    project: "System Optimization"
  }
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100, // Reduced distance for subtler entrance
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      let next = prev + newDirection;
      if (next < 0) next = testimonials.length - 1;
      if (next >= testimonials.length) next = 0;
      return next;
    });
  };

  return (
    <section className="py-32 px-6 md:px-16 bg-[#080808] border-t border-white/10 flex flex-col items-start overflow-hidden">
      
      {/* Header */}
      <div className="mb-20 text-left w-full flex flex-col md:flex-row justify-between items-end gap-8">
         <Reveal width="fit-content">
           <div className="flex flex-col items-start">
             <span className="font-mono text-xs text-neutral-500 mb-4 tracking-widest uppercase border border-white/10 px-2 py-1 rounded">Validation</span>
             <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">CLIENT<br/>WORDS</h2>
           </div>
         </Reveal>

         {/* Navigation Controls (Desktop) */}
         <Reveal width="fit-content" delay={0.2}>
            <div className="hidden md:flex gap-4">
              <button 
                onClick={() => paginate(-1)}
                className="w-14 h-14 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 group cursor-none"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => paginate(1)}
                className="w-14 h-14 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 group cursor-none"
              >
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
         </Reveal>
      </div>

      {/* Slider Area */}
      <div className="w-full relative min-h-[400px] md:min-h-[350px]">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 }
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);

              if (swipe < -swipeConfidenceThreshold) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1);
              }
            }}
            className="absolute w-full max-w-4xl cursor-grab active:cursor-grabbing left-0 top-0"
          >
             <div className="flex flex-col items-start gap-8">
                <Quote size={48} className="text-neutral-700 opacity-50" />
                <h3 className="text-2xl md:text-4xl font-light leading-snug text-neutral-200 tracking-tight text-left">
                  "{testimonials[currentIndex].text}"
                </h3>
                
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mt-4 w-full">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center font-mono text-sm text-neutral-400 shrink-0 border border-white/5">
                        {testimonials[currentIndex].author.charAt(0)}
                     </div>
                     <div className="flex flex-col items-start">
                        <span className="text-white font-bold">{testimonials[currentIndex].author}</span>
                        <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">{testimonials[currentIndex].role}</span>
                     </div>
                   </div>

                   <div className="hidden md:block w-px h-8 bg-white/10 mx-4"></div>
                   
                   <span className="font-mono text-[10px] md:text-xs text-neutral-600 uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full">
                      Project: {testimonials[currentIndex].project}
                   </span>
                </div>
             </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile Navigation Controls */}
      <div className="flex md:hidden gap-4 mt-0 w-full justify-start z-10 relative">
          <button 
            onClick={() => paginate(-1)}
            className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
          >
            <ArrowLeft size={18} />
          </button>
          <button 
            onClick={() => paginate(1)}
            className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
          >
            <ArrowRight size={18} />
          </button>
      </div>

      {/* Progress Indicators */}
      <div className="flex gap-2 mt-8 md:mt-4 z-10 relative">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
               const dir = index > currentIndex ? 1 : -1;
               setDirection(dir);
               setCurrentIndex(index);
            }}
            className={`h-1 transition-all duration-300 rounded-full ${index === currentIndex ? "w-12 bg-white" : "w-4 bg-white/20 hover:bg-white/40"}`}
          />
        ))}
      </div>

    </section>
  );
};