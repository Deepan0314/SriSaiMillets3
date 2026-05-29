import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
const testimonials = [
{
  id: 1,
  name: 'Priya Sharma',
  role: 'Fitness Enthusiast',
  content:
  'The multi-millet pasta is a game changer! It tastes exactly like regular pasta but leaves me feeling light and energetic. My kids love it too.',
  avatar:
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  rating: 5
},
{
  id: 2,
  name: 'Rahul Verma',
  role: 'Nutritionist',
  content:
  'I regularly recommend Milletra products to my clients. The authenticity of their health mixes and the zero-preservative promise is exactly what we need today.',
  avatar:
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  rating: 5
},
{
  id: 3,
  name: 'Anita Desai',
  role: 'Homemaker',
  content:
  "The Ragi Laddus remind me of my grandmother's recipe. Pure, perfectly sweetened, and incredibly fresh. It's hard to stop at just one!",
  avatar:
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
  rating: 4
}];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
  setCurrentIndex(
    (prev) => (prev - 1 + testimonials.length) % testimonials.length
  );
  return (
    <section className="py-24 bg-cream-dark relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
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
            className="font-serif text-4xl md:text-5xl font-bold text-forest mb-4">
            
            Stories of Health
          </motion.h2>
          <motion.div
            initial={{
              opacity: 0,
              width: 0
            }}
            whileInView={{
              opacity: 1,
              width: '80px'
            }}
            viewport={{
              once: true
            }}
            className="h-1 bg-leaf mx-auto rounded-full" />
          
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Quote Icon Background */}
          <div className="absolute -top-10 -left-10 text-forest/5 z-0">
            <Quote size={120} />
          </div>

          <div className="relative z-10 bg-white rounded-3xl p-8 md:p-12 shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                transition={{
                  duration: 0.3
                }}
                className="flex flex-col items-center text-center">
                
                <div className="flex gap-1 text-leaf mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) =>
                  <Star key={i} size={20} fill="currentColor" />
                  )}
                </div>

                <p className="font-serif text-xl md:text-2xl text-forest/80 leading-relaxed mb-8 italic">
                  "{testimonials[currentIndex].content}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-leaf" />
                  
                  <div className="text-left">
                    <h4 className="font-bold text-forest">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-sm text-forest/60">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-6">
              <button
                onClick={prev}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-forest hover:text-leaf hover:scale-110 transition-all">
                
                <ChevronLeft size={24} />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-6">
              <button
                onClick={next}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-forest hover:text-leaf hover:scale-110 transition-all">
                
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) =>
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${idx === currentIndex ? 'bg-leaf w-8' : 'bg-forest/20'}`} />

            )}
          </div>
        </div>
      </div>
    </section>);

}