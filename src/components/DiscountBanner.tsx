import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
export function DiscountBanner() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-forest via-leaf to-forest animate-gradient-x opacity-90" />

      {/* Texture Overlay */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
          'url("https://www.transparenttextures.com/patterns/wood-pattern.png")'
        }} />
      

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-cream/10 backdrop-blur-sm border border-white/20 p-8 md:p-12 rounded-3xl">
          <div className="text-center md:text-left">
            <motion.span
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              className="inline-block px-4 py-1 bg-cream/20 text-cream rounded-full text-sm font-medium tracking-wider uppercase mb-4">
              
              Limited Time Offer
            </motion.span>
            <motion.h2
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.1
              }}
              className="font-serif text-4xl md:text-6xl font-bold text-cream mb-4">
              
              Flat 20% OFF
            </motion.h2>
            <motion.p
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.2
              }}
              className="text-cream/90 text-lg md:text-xl max-w-xl">
              
              Healthy living starts here. Stock up on your favorite millet
              products and traditional mixes.
            </motion.p>
          </div>

          <motion.button
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.3
            }}
            className="group flex items-center gap-3 bg-cream text-forest px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-colors shadow-xl">
            
            <Link to="/products"> Shop Now</Link>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </div>
    </section>);

}