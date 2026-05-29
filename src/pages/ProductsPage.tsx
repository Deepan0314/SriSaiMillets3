import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  ShoppingCart,
  Heart,
  Search,
  SlidersHorizontal,
  Leaf } from
'lucide-react';
import { FloatingLeaves } from '../components/FloatingLeaves';
type Product = {
  id: number;
  name: string;
  price: string;
  rating: number;
  img: string;
  discount: string;
  category: string;
  description: string;
};
const products: Product[] = [
{
  id: 1,
  name: 'Millet Noodles',
  price: '$12.99',
  rating: 4.8,
  img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80',
  discount: '10% OFF',
  category: 'Noodles & Pasta',
  description: 'Wholesome noodles crafted from foxtail and pearl millet.'
},
{
  id: 2,
  name: 'Ragi Laddu',
  price: '$8.50',
  rating: 4.9,
  img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80',
  discount: 'New',
  category: 'Sweets',
  description: 'Traditional finger millet ladoos with jaggery and ghee.'
},
{
  id: 3,
  name: 'Thinai Cookies',
  price: '$6.99',
  rating: 4.7,
  img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80',
  discount: '15% OFF',
  category: 'Snacks',
  description: 'Crunchy foxtail millet cookies, mildly sweet & guilt-free.'
},
{
  id: 4,
  name: 'Kambu Health Mix',
  price: '$14.00',
  rating: 5.0,
  img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80',
  discount: 'Best Seller',
  category: 'Health Mixes',
  description: 'Pearl millet powered breakfast mix for daily nutrition.'
},
{
  id: 5,
  name: 'Multi Millet Pasta',
  price: '$11.50',
  rating: 4.6,
  img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80',
  discount: '20% OFF',
  category: 'Noodles & Pasta',
  description: 'Five-millet blend pasta — al dente, rich in fiber.'
},
{
  id: 6,
  name: 'Jowar Crackers',
  price: '$5.99',
  rating: 4.5,
  img: 'https://images.unsplash.com/photo-1590005354167-6da97870c757?auto=format&fit=crop&w=600&q=80',
  discount: 'New',
  category: 'Snacks',
  description: 'Crisp sorghum crackers with hand-ground spices.'
},
{
  id: 7,
  name: 'Bajra Energy Bars',
  price: '$9.50',
  rating: 4.8,
  img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=600&q=80',
  discount: '12% OFF',
  category: 'Snacks',
  description: 'Pearl millet & date energy bars — pure trail fuel.'
},
{
  id: 8,
  name: 'Foxtail Millet Flour',
  price: '$7.25',
  rating: 4.7,
  img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
  discount: 'Organic',
  category: 'Health Mixes',
  description: 'Stone-ground foxtail millet flour for everyday rotis.'
},
{
  id: 9,
  name: 'Ragi Chocolate Bites',
  price: '$10.99',
  rating: 4.9,
  img: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=600&q=80',
  discount: '18% OFF',
  category: 'Sweets',
  description: 'Dark cocoa meets ragi — a wholesome indulgence.'
},
{
  id: 10,
  name: 'Traditional Sundal Mix',
  price: '$6.50',
  rating: 4.6,
  img: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=600&q=80',
  discount: 'Heritage',
  category: 'Traditional',
  description: 'Coastal-style sundal with millets and curry leaves.'
},
{
  id: 11,
  name: 'Little Millet Upma',
  price: '$8.99',
  rating: 4.7,
  img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80',
  discount: 'New',
  category: 'Health Mixes',
  description: 'Quick-cook upma mix — breakfast in 5 minutes.'
},
{
  id: 12,
  name: 'Kodo Millet Vermicelli',
  price: '$7.99',
  rating: 4.5,
  img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80',
  discount: '10% OFF',
  category: 'Noodles & Pasta',
  description: 'Light, silky vermicelli from kodo millet.'
}];

const categories = [
'All',
'Noodles & Pasta',
'Sweets',
'Snacks',
'Health Mixes',
'Traditional'];

// Unified gradient-border card (Thinai Cookies style from homepage Trending Naturals)
const GradientBorderCard = ({ p }: {p: Product;}) =>
<motion.div
  whileHover={{
    y: -8
  }}
  transition={{
    type: 'spring',
    stiffness: 300,
    damping: 22
  }}
  className="group relative rounded-2xl p-[2px] bg-gradient-to-br from-leaf via-cream to-earth-light overflow-hidden">
  
    <div className="bg-cream p-4 rounded-[14px] h-full">
      {/* Image */}
      <div className="relative aspect-square rounded-xl overflow-hidden mb-4">
        <div className="absolute top-3 left-3 z-20">
          <span className="bg-leaf text-cream text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {p.discount}
          </span>
        </div>
        <button className="absolute top-3 right-3 z-20 p-2 bg-cream/80 backdrop-blur-sm rounded-full text-forest hover:text-leaf hover:bg-cream transition-colors shadow-sm">
          <Heart size={16} />
        </button>
        <img
        src={p.img}
        alt={p.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      
      </div>

      {/* Details */}
      <div className="mt-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-serif text-lg font-semibold text-forest">
            {p.name}
          </h3>
          <div className="flex items-center gap-1 text-earth-light">
            <Star size={14} fill="currentColor" />
            <span className="text-sm font-medium">{p.rating}</span>
          </div>
        </div>
        <p className="text-forest/60 text-xs mb-3">{p.category}</p>
        <div className="flex justify-between items-center mt-3">
          <span className="font-sans text-lg font-bold text-forest">
            {p.price}
          </span>
          <button className="flex items-center gap-2 bg-forest text-cream px-4 py-2 rounded-full text-sm font-medium hover:bg-leaf transition-colors">
            <ShoppingCart size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  </motion.div>;

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
      (activeCategory === 'All' || p.category === activeCategory) &&
      p.name.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === 'price-asc') {
      list = [...list].sort(
        (a, b) => parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1))
      );
    } else if (sort === 'price-desc') {
      list = [...list].sort(
        (a, b) => parseFloat(b.price.slice(1)) - parseFloat(a.price.slice(1))
      );
    } else if (sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategory, query, sort]);
  return (
    <div className="bg-cream min-h-screen">
      {/* Header banner */}
      <section className="relative pt-40 pb-20 bg-forest text-cream overflow-hidden">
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
            
            The Catalog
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
            
            All Natural Products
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
            className="text-cream/70 max-w-xl mx-auto">
            
            Explore our full range of millet-based foods — every item is
            farm-fresh, preservative-free, and made with traditional recipes.
          </motion.p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="sticky top-[72px] z-30 bg-cream/95 backdrop-blur-md border-b border-forest/10">
        <div className="container mx-auto px-6 md:px-12 py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0 -mx-1 px-1 flex-1">
            {categories.map((c) =>
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`relative shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === c ? 'text-cream' : 'text-forest/70 hover:text-forest'}`}>
              
                {activeCategory === c &&
              <motion.span
                layoutId="activeCat"
                className="absolute inset-0 bg-forest rounded-full"
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30
                }} />

              }
                <span className="relative z-10">{c}</span>
              </button>
            )}
          </div>

          <div className="relative flex-1 lg:flex-none lg:w-64">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-forest/50" />
            
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-cream-dark/60 border border-forest/10 text-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/20" />
            
          </div>

          <div className="relative">
            <SlidersHorizontal
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-forest/50 pointer-events-none" />
            
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="pl-10 pr-8 py-2.5 rounded-full bg-cream-dark/60 border border-forest/10 text-sm focus:outline-none focus:border-leaf appearance-none cursor-pointer">
              
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section className="py-16">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex justify-between items-center mb-8">
            <p className="text-forest/70 text-sm">
              Showing{' '}
              <span className="font-bold text-forest">{filtered.length}</span>{' '}
              products
            </p>
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              
              {filtered.map((p, i) =>
              <motion.div
                key={p.id}
                layout
                initial={{
                  opacity: 0,
                  y: 30
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9
                }}
                transition={{
                  delay: i % 8 * 0.06,
                  duration: 0.4
                }}>
                
                  <GradientBorderCard p={p} />
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 &&
          <div className="text-center py-24">
              <Leaf className="mx-auto text-leaf mb-4" size={48} />
              <p className="font-serif text-2xl text-forest mb-2">
                Nothing here yet
              </p>
              <p className="text-forest/60 text-sm">
                Try a different category or search term.
              </p>
            </div>
          }
        </div>
      </section>
    </div>);

}