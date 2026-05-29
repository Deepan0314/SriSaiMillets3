import React from 'react';
import { Leaf, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Footer() {
  return (
    <footer className="bg-forest text-cream pt-20 pb-10 border-t border-leaf/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-cream text-forest">
                <Leaf size={24} />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-cream">
                Sri Sai Millets
              </span>
            </a>
            <p className="text-cream/70 text-sm leading-relaxed">
              Bringing traditional superfoods back to modern tables. 100%
              natural, organic, and crafted with love.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 font-serif">Quick Links</h4>
            <ul className="space-y-4">
              {[
              {title:'About Us',
                link:'about',
              },
              {title:'shop Products',
                link:'/products',
              },
              {title:'Contact Us',
                link:'/',
              },
              {title:'FAQs',
                link:'/',
              },
              ].
              map((list,i) =>
              <li key={i}>
                  <Link to={list.link}
                  
                  className="text-cream/70 hover:text-leaf transition-colors text-sm flex items-center gap-2 group">
                  
                    <span className="w-1.5 h-1.5 rounded-full bg-leaf opacity-0 group-hover:opacity-100 transition-opacity" />
                    {list.title}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-lg mb-6 font-serif">Categories</h4>
            <ul className="space-y-4">
              {[
              'Millet Noodles',
              'Ragi Sweets',
              'Health Mixes',
              'Traditional Snacks',
              'Organic Grains'].
              map((link) =>
              <li key={link}>
                  <a
                  href="#"
                  className="text-cream/70 hover:text-leaf transition-colors text-sm flex items-center gap-2 group">
                  
                    <span className="w-1.5 h-1.5 rounded-full bg-leaf opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6 font-serif">Newsletter</h4>
            <p className="text-cream/70 text-sm mb-4">
              Subscribe to get special offers, free giveaways, and
              once-in-a-lifetime deals.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-cream/10 border border-cream/20 rounded-full py-3 px-5 pr-12 text-sm focus:outline-none focus:border-leaf transition-colors text-cream placeholder:text-cream/40" />
              
              <button className="absolute right-1.5 top-1.5 bottom-1.5 w-9 bg-leaf rounded-full flex items-center justify-center hover:bg-cream hover:text-forest transition-colors">
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-cream/50">
          <p>
            © {new Date().getFullYear()} Sri Sai Millets. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-leaf transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-leaf transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-leaf transition-colors">
              Shipping Info
            </a>
          </div>
        </div>
      </div>
    </footer>);

}