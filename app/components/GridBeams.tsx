'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

// Create a single beam that moves along a path
function Beam({ delay, duration, x, y, horizontal }: { delay: number; duration: number; x: number; y: number; horizontal: boolean }) {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        left: horizontal ? '-10%' : `${x}%`,
        top: horizontal ? `${y}%` : '-10%',
        width: horizontal ? '10%' : '1px',
        height: horizontal ? '1px' : '10%',
      }}
      animate={{ 
        opacity: [0, 1, 1, 0],
        left: horizontal ? '110%' : `${x}%`,
        top: horizontal ? `${y}%` : '110%',
      }}
      transition={{ 
        duration: duration, 
        delay: delay,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: Math.random() * 5 + 2 // Random delay between repeats
      }}
      className="absolute bg-linear-to-r from-transparent via-[#00FF00] to-transparent shadow-[0_0_10px_#00FF00] z-0 pointer-events-none"
      style={{
           // Adjust gradient direction based on orientation
           backgroundImage: horizontal 
             ? 'linear-gradient(90deg, transparent, #00FF00, transparent)'
             : 'linear-gradient(180deg, transparent, #00FF00, transparent)'
      }}
    />
  );
}

export function GridBeams() {
  const [beams, setBeams] = useState<any[]>([]);

  useEffect(() => {
     // Generate a set of random beams
     const newBeams = Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        horizontal: Math.random() > 0.5,
        x: Math.floor(Math.random() * 20) * 5, // Snap to roughly 5% grid increments
        y: Math.floor(Math.random() * 20) * 5,
        duration: Math.random() * 3 + 4, // 4-7 seconds duration
        delay: Math.random() * 5 // Initial delay
     }));
     setBeams(newBeams);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
       {beams.map((beam) => (
          <Beam key={beam.id} {...beam} />
       ))}
    </div>
  );
}
