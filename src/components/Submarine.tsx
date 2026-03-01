"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

export function Submarine() {
  const { scrollYProgress } = useScroll();
  
  // Smooth the scroll progress for animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate Submarine movement
  // We want it to move horizontally across the screen while descending
  const x = useTransform(smoothProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], ["10%", "80%", "10%", "85%", "15%", "50%"]);
  const y = useTransform(smoothProgress, [0, 1], ["10vh", "90vh"]);
  const rotate = useTransform(smoothProgress, 
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1], 
    [0, 5, -5, 10, -10, 360, 10, -5, 5, -10, 0]
  );
  
  // Scale based on "depth" or speed boost moments
  const scale = useTransform(smoothProgress, 
    [0, 0.7, 0.8, 0.85, 0.9, 1], 
    [1, 1, 1.5, 0.8, 1, 1]
  );

  return (
    <motion.div
      style={{
        position: "fixed",
        left: x,
        top: y,
        rotate,
        scale,
        zIndex: 100,
      }}
      className="pointer-events-none drop-shadow-2xl"
    >
      <div className="relative w-28 h-18 bg-yellow-400 rounded-full border-4 border-yellow-600 doodle-shadow">
        {/* Periscope */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-8 bg-yellow-500 border-x-4 border-t-4 border-yellow-600 rounded-t-lg" />
        
        {/* Window */}
        <div className="absolute top-4 left-5 w-8 h-8 bg-cyan-200 border-2 border-cyan-400 rounded-full overflow-hidden shadow-inner">
           <div className="absolute top-1 left-1 w-3 h-3 bg-white rounded-full opacity-60" />
        </div>

        {/* Headlight Housing & Cone */}
        <div className="absolute -right-1 top-1/2 -translate-y-1/2 flex items-center">
          {/* Housing */}
          <div className="w-4 h-6 bg-yellow-600 border-2 border-yellow-700 rounded-r-md z-10" />
          
          {/* Lamp Glass */}
          <div className="w-2 h-4 bg-yellow-100 rounded-full blur-[1px] absolute right-0" />

          {/* Light Cone */}
          <div 
            className="absolute left-1 w-64 h-48 pointer-events-none"
            style={{
              clipPath: "polygon(0% 50%, 100% 0%, 100% 100%)",
              background: "radial-gradient(circle at 0% 50%, rgba(255, 255, 200, 0.4) 0%, rgba(255, 255, 200, 0) 70%)",
              filter: "blur(12px)",
            }}
          />
          
          {/* Particle Glow inside beam */}
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute left-6 w-32 h-20 bg-yellow-100/10 blur-xl rounded-full"
          />
        </div>

        {/* Rear Booster / Thruster */}
        <div className="absolute -left-4 top-1/2 -translate-y-1/2 flex items-center">
          {/* Booster Housing */}
          <div className="w-6 h-8 bg-yellow-700 border-2 border-yellow-800 rounded-l-lg z-10" />
          
          {/* Motor / Cooler Style Fan (Inside/Rear) */}
          <div className="absolute -left-2 w-7 h-7 bg-gray-800 rounded-full border-2 border-gray-600 flex items-center justify-center overflow-hidden">
             {/* Blades */}
             <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 0.1, repeat: Infinity, ease: "linear" }}
               className="relative w-full h-full"
             >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-gray-400" />
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-1 bg-gray-400" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-full bg-gray-400 rotate-45" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-full bg-gray-400 -rotate-45" />
             </motion.div>
          </div>

          {/* Doodled Fire / Thrust Effect */}
          <motion.div
            animate={{ 
              scaleX: [1, 1.2, 1],
              opacity: [0.6, 0.9, 0.6],
              x: [-2, -5, -2]
            }}
            transition={{ duration: 0.4, repeat: Infinity }}
            className="absolute -left-12 w-12 h-6 origin-right"
          >
             <div 
               className="w-full h-full bg-orange-400/40"
               style={{
                 clipPath: "polygon(0% 50%, 40% 10%, 100% 30%, 100% 70%, 40% 90%)",
                 filter: "blur(2px)"
               }}
             />
             <div 
               className="absolute top-1 left-2 w-8 h-4 bg-yellow-300/40"
               style={{
                 clipPath: "polygon(0% 50%, 40% 20%, 100% 40%, 100% 60%, 40% 80%)",
                 filter: "blur(1px)"
               }}
             />
          </motion.div>
        </div>

        {/* Rivets / Details */}
        <div className="absolute top-2 left-1/4 w-1 h-1 bg-yellow-600 rounded-full" />
        <div className="absolute bottom-2 left-1/4 w-1 h-1 bg-yellow-600 rounded-full" />
        <div className="absolute top-2 right-1/4 w-1 h-1 bg-yellow-600 rounded-full" />
        <div className="absolute bottom-2 right-1/4 w-1 h-1 bg-yellow-600 rounded-full" />
      </div>
    </motion.div>
  );
}
