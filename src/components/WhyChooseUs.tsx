import React from 'react';
import { motion } from 'framer-motion';
import {
  Leaf,
  ShieldCheck,
  Tractor,
  UtensilsCrossed,
  HeartPulse } from
'lucide-react';
const features = [
{
  icon: Leaf,
  title: '100% Natural',
  desc: 'No artificial colors or flavors. Just pure nature.'
},
{
  icon: ShieldCheck,
  title: 'No Preservatives',
  desc: 'Freshly made and packed to retain natural goodness.'
},
{
  icon: Tractor,
  title: 'Farm Fresh',
  desc: 'Sourced directly from sustainable traditional farms.'
},
{
  icon: UtensilsCrossed,
  title: 'Traditional Recipes',
  desc: 'Authentic methods passed down through generations.'
},
{
  icon: HeartPulse,
  title: 'Nutritious',
  desc: 'Rich in fiber, proteins, and essential minerals.'
}];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-forest text-cream relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(#faf6ee 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
      

      <div className="container mx-auto px-6 md:px-12 relative z-10">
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
            className="font-serif text-4xl md:text-5xl font-bold mb-4">
            
            Why Choose Milletra?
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
              delay: 0.1
            }}
            className="text-cream/70 max-w-2xl mx-auto text-lg">
            
            We believe in food that loves you back. Every product is crafted
            with care, keeping your health and nature in mind.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {features.map((feature, index) =>
          <motion.div
            key={feature.title}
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
              delay: index * 0.1
            }}
            whileHover={{
              y: -10
            }}
            className="bg-cream/5 backdrop-blur-sm border border-cream/10 p-8 rounded-2xl text-center group hover:bg-cream/10 transition-colors">
            
              <div className="w-16 h-16 mx-auto bg-leaf/20 rounded-full flex items-center justify-center text-leaf mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-cream/60 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}