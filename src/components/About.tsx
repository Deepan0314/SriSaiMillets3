import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
const Counter = ({
  end,
  suffix = '',
  title




}: {end: number;suffix?: string;title: string;}) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true
  });
  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, end]);
  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-4xl md:text-5xl font-bold text-leaf mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-forest/70 text-sm uppercase tracking-wider font-medium">
        {title}
      </div>
    </div>);

};
export function About() {
  return (
    <section id="about" className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-cream-dark rounded-l-[100px] opacity-50 -z-10" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className="relative">
            
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=800&q=80"
                alt="Traditional Farming"
                className="w-full h-full object-cover" />
              
              <div className="absolute inset-0 bg-forest/10 mix-blend-multiply" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.8
              }}
              whileInView={{
                opacity: 1,
                scale: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.5
              }}
              className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-leaf/20 rounded-full flex items-center justify-center text-leaf">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-forest">100% Organic</h4>
                  <p className="text-sm text-forest/70">Certified Natural</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <div>
            <motion.div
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
              }}>
              
              <span className="text-leaf font-medium tracking-wider uppercase mb-4 block">
                Our Story
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest mb-6 leading-tight">
                Rooted in Tradition, <br />
                Grown for Tomorrow
              </h2>
              <p className="text-forest/80 text-lg mb-6 leading-relaxed">
                Milletra began with a simple vision: to bring the forgotten
                superfoods of our ancestors back to modern dining tables. We
                work directly with traditional farmers who practice sustainable,
                chemical-free agriculture.
              </p>
            </motion.div>

            <div className="space-y-8 mt-12">
              <motion.div
                initial={{
                  opacity: 0,
                  x: 20
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  delay: 0.2
                }}
                className="flex gap-4">
                
                <div className="w-1 h-full bg-leaf rounded-full" />
                <div>
                  <h3 className="font-serif text-2xl font-bold text-forest mb-2">
                    Our Vision
                  </h3>
                  <p className="text-forest/70">
                    To create a healthier world where traditional, nutrient-rich
                    foods are accessible, delicious, and celebrated by every
                    generation.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{
                  opacity: 0,
                  x: 20
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  delay: 0.3
                }}
                className="flex gap-4">
                
                <div className="w-1 h-full bg-earth-light rounded-full" />
                <div>
                  <h3 className="font-serif text-2xl font-bold text-forest mb-2">
                    Our Mission
                  </h3>
                  <p className="text-forest/70">
                    Empowering local farmers through fair trade while delivering
                    100% natural, preservative-free millet products that nourish
                    the body and soul.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Counters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-forest/10">
              <Counter end={50} suffix="K+" title="Customers" />
              <Counter end={100} suffix="%" title="Natural" />
              <Counter end={25} suffix="+" title="Products" />
              <Counter end={10} suffix="+" title="Years" />
            </div>
          </div>
        </div>
      </div>
    </section>);

}