import React from 'react';
import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
export function FloatingLeaves() {
  const leaves = Array.from({
    length: 12
  });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {leaves.map((_, i) => {
        const randomX = Math.random() * 100;
        const randomDelay = Math.random() * 5;
        const randomDuration = 15 + Math.random() * 15;
        const randomSize = 16 + Math.random() * 24;
        const randomRotation = Math.random() * 360;
        return (
          <motion.div
            key={i}
            className="absolute text-leaf/30"
            initial={{
              y: '-10%',
              x: `${randomX}vw`,
              rotate: randomRotation,
              opacity: 0
            }}
            animate={{
              y: '110vh',
              x: `${randomX + (Math.random() * 20 - 10)}vw`,
              rotate: randomRotation + 360,
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: randomDuration,
              delay: randomDelay,
              repeat: Infinity,
              ease: 'linear'
            }}>
            
            <Leaf size={randomSize} strokeWidth={1} />
          </motion.div>);

      })}
    </div>);

}