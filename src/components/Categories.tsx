import React from 'react';
import { motion } from 'framer-motion';
import { Wheat, Cookie, Coffee, Leaf, Utensils } from 'lucide-react';
const categories = [
{
  name: 'Millet Noodles',
  icon: Utensils,
  img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80'
},
{
  name: 'Ragi Sweets',
  icon: Cookie,
  img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80'
},
{
  name: 'Millet Snacks',
  icon: Wheat,
  img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80'
},
{
  name: 'Health Mixes',
  icon: Coffee,
  img: 'https://images.unsplash.com/photo-1615486171448-4af6889eb205?auto=format&fit=crop&w=600&q=80'
},
{
  name: 'Traditional',
  icon: Leaf,
  img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'
}];

export function Categories() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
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
            
            Shop by Category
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

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, index) =>
          <motion.div
            key={cat.name}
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
            className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/5]">
            
              <div className="absolute inset-0 bg-forest/20 group-hover:bg-forest/10 transition-colors duration-500 z-10" />
              <img
              src={cat.img}
              alt={cat.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            
              <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent z-20" />

              <div className="absolute bottom-0 left-0 right-0 p-6 z-30 flex flex-col items-center text-center transform transition-transform duration-500 group-hover:-translate-y-2">
                <div className="w-12 h-12 bg-cream/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 text-cream group-hover:bg-leaf transition-colors duration-300">
                  <cat.icon size={24} />
                </div>
                <h3 className="font-serif text-lg font-medium text-cream">
                  {cat.name}
                </h3>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}