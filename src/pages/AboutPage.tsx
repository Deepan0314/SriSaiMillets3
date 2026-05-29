import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Sprout, HeartHandshake, Globe2 } from 'lucide-react';
import { FloatingLeaves } from '../components/FloatingLeaves';
import { About } from '../components/About';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';
const values = [
{
  icon: Sprout,
  title: 'Sustainably Grown',
  desc: 'We partner with traditional farmers who grow millets using chemical-free, regenerative methods.'
},
{
  icon: HeartHandshake,
  title: 'Fair Trade',
  desc: 'Every purchase directly supports the farming communities that nourish our heritage.'
},
{
  icon: Leaf,
  title: 'Naturally Pure',
  desc: 'No preservatives, no artificial flavors — just the goodness of grains and traditional recipes.'
},
{
  icon: Globe2,
  title: 'Heritage First',
  desc: 'Reviving ancient grains and time-tested recipes for a healthier modern lifestyle.'
}];

export function AboutPage() {
  return (
    <div className="bg-cream">
      {/* Hero banner */}
      <section className="relative pt-40 pb-24 bg-forest text-cream overflow-hidden">
        <FloatingLeaves />
        <div className="absolute inset-0 bg-gradient-to-b from-forest via-forest to-forest/95" />
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.span
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="inline-block px-4 py-1 bg-leaf/20 border border-leaf/30 text-leaf rounded-full text-sm tracking-wider uppercase mb-6">
            
            Our Journey
          </motion.span>
          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.1
            }}
            className="font-serif text-5xl md:text-6xl font-bold mb-4">
            
            About Sri Sai Millets
          </motion.h1>
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.2
            }}
            className="text-cream/70 max-w-2xl mx-auto text-lg">
            
            Rooted in tradition, growing for tomorrow — discover the story
            behind every grain we deliver.
          </motion.p>
        </div>
      </section>

      {/* Existing rich About section */}
      <About />

      {/* Values */}
      <section className="py-24 bg-cream-dark">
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
              
              What We Stand For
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) =>
            <motion.div
              key={v.title}
              initial={{
                opacity: 0,
                y: 30
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.1
              }}
              whileHover={{
                y: -8
              }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-forest/5">
              
                <div className="w-14 h-14 bg-leaf/15 rounded-full flex items-center justify-center text-leaf mb-5">
                  <v.icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl font-bold text-forest mb-3">
                  {v.title}
                </h3>
                <p className="text-forest/70 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
    </div>);

}