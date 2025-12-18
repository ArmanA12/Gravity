
import React, { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation, Variant } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  // Fix: Changed width type from literals to string to support various CSS width units (like percentages)
  width?: string;
  delay?: number;
  className?: string;
  duration?: number;
  blurStrength?: number;
}

export const Reveal: React.FC<RevealProps> = ({ 
  children, 
  width = "100%", 
  delay = 0.25,
  className = "",
  duration = 0.8, // Slightly faster duration for the "snap" feel
  blurStrength = 8
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const variants: Record<string, Variant> = {
    hidden: { 
      opacity: 0, 
      y: 40,
      filter: `blur(${blurStrength}px)`,
      scale: 1.02 // Slight scale down effect on reveal
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration: duration,
        // "Luxury" Easing: Slow start -> Fast Middle -> Very Slow Settle
        ease: [0.16, 1, 0.3, 1], 
        delay: delay,
      }
    },
  };

  return (
    <div ref={ref} style={{ position: "relative", width }} className={className}>
      <motion.div
        variants={variants}
        initial="hidden"
        animate={controls}
        style={{ 
          willChange: "transform, opacity, filter",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
