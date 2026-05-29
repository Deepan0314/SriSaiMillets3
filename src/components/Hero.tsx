import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FloatingLeaves } from './FloatingLeaves';

import milletSummer from '../assets/milletSummer.png';
import Allmillets from '../assets/AllMillets.png';
import Raginoodles from '../assets/Raginoodles.png';

const images = [
  Allmillets,
  milletSummer,
  Raginoodles
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="
        relative
        w-[400px]
        md:w-full
        min-h-scre
        h-[100svh]
        overflow-hidden
        bg-forest
      "
    >

      {/* Background Image Slider */}
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt="Healthy Food"

          initial={{
            opacity: 0,
            scale: 1.05
          }}

          animate={{
            opacity: 0.6,
            scale: 1
          }}

          exit={{
            opacity: 0
          }}

          transition={{
            duration: 1.5,
            ease: 'easeInOut'
          }}

          className="
            absolute
            inset-0
            w-[400px]
            h-screen
            md:w-full
            md:h-full
            object-cover
            object-center
            md:object-center
            lg:object-center
          "
        />
      </AnimatePresence>

      {/* Dark Gradient Overlay */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-black/30
          via-black/20
          to-black/70
        "
      />

      {/* Floating Leaves */}
      <div className="absolute inset-0 z-10">
        <FloatingLeaves />
      </div>

      {/* Optional Hero Content Area */}
      <div
        className="
          relative
          z-20
          flex
          flex-col
          justify-center
          items-center
          text-center
          h-full
          px-4
          sm:px-6
          md:px-10
          lg:px-20
        "
      >
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="
          absolute
          bottom-4
          sm:bottom-6
          md:bottom-8
          left-1/2
          -translate-x-1/2
          z-30
          text-cream
          flex
          flex-col
          items-center
          gap-2
        "
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 1,
          duration: 1
        }}
      >

        <span
          className="
            text-[10px]
            sm:text-xs
            tracking-[3px]
            uppercase
          "
        >
          Scroll
        </span>

        <motion.div
          animate={{
            y: [0, 10, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: 'easeInOut'
          }}
        >
          <ChevronDown
            className="
              w-6 h-6
              sm:w-7 sm:h-7
              md:w-8 md:h-8
            "
            strokeWidth={1.5}
          />
        </motion.div>

      </motion.div>

    </section>
  );
}