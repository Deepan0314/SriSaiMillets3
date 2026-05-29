import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
type Product = {
  id: number;
  name: string;
  price: string;
  rating: number;
  img: string;
  discount: string;
};
const products: Product[] = [
{
  id: 1,
  name: 'Millet Noodles',
  price: '$12.99',
  rating: 4.8,
  img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80',
  discount: '10% OFF'
},
{
  id: 2,
  name: 'Ragi Laddu',
  price: '$8.50',
  rating: 4.9,
  img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80',
  discount: 'New'
},
{
  id: 3,
  name: 'Thinai Cookies',
  price: '$6.99',
  rating: 4.7,
  img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80',
  discount: '15% OFF'
},
{
  id: 4,
  name: 'Kambu Health Mix',
  price: '$14.00',
  rating: 5.0,
  img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80',
  discount: 'Best Seller'
},
{
  id: 5,
  name: 'Multi Millet Pasta',
  price: '$11.50',
  rating: 4.6,
  img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80',
  discount: '20% OFF'
}];

const ProductCard = ({ product }: {product: Product;}) =>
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
            {product.discount}
          </span>
        </div>
        <button className="absolute top-3 right-3 z-20 p-2 bg-cream/80 backdrop-blur-sm rounded-full text-forest hover:text-leaf hover:bg-cream transition-colors shadow-sm">
          <Heart size={16} />
        </button>
        <img
        src={product.img}
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      
      </div>

      {/* Details */}
      <div className="mt-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-serif text-lg font-semibold text-forest">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 text-earth-light">
            <Star size={14} fill="currentColor" />
            <span className="text-sm font-medium">{product.rating}</span>
          </div>
        </div>
        <div className="flex justify-between items-center mt-3">
          <span className="font-sans text-lg font-bold text-forest">
            {product.price}
          </span>
          <button className="flex items-center gap-2 bg-forest text-cream px-4 py-2 rounded-full text-sm font-medium hover:bg-leaf transition-colors">
            <ShoppingCart size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  </motion.div>;

export function Products() {
  return (
    <section id="products" className="py-24 bg-cream-dark">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2
              initial={{
                opacity: 0,
                x: -20
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              className="font-serif text-4xl md:text-5xl font-bold text-forest mb-4">
              
              Trending Naturals
            </motion.h2>
            <motion.p
              initial={{
                opacity: 0,
                x: -20
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.1
              }}
              className="text-forest/70 max-w-md">
              
              Discover our most loved traditional recipes, crafted with care and
              100% natural ingredients.
            </motion.p>
          </div>
          <motion.button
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
            className="text-leaf font-medium hover:text-forest transition-colors border-b-2 border-leaf hover:border-forest pb-1">
            
            <Link to="/products"> View All Products</Link>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {products.map((product, index) =>
          <motion.div
            key={product.id}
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
            }}>
            
              <ProductCard product={product} />
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}