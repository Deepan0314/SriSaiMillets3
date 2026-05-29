import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, ShoppingCart, Menu, X, LogIn, UserPlus } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const onRouteWithSolidHeader =
  location.pathname === '/products' || location.pathname === '/about';
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const isSolid = isScrolled || onRouteWithSolidHeader;
  type NavLink = {
    name: string;
    to?: string;
    hash?: string;
  };
  const navLinks: NavLink[] = [
  {
    name: 'Home',
    hash: '#home'
  },
  {
    name: 'Products',
    to: '/products'
  },
  {
    name: 'About',
    to: '/about'
  },
  {
    name: 'Contact',
    hash: '#contact'
  }];

  const handleHashClick = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
    } else {
      const el = document.querySelector(hash);
      if (el)
      el.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isSolid ? 'bg-cream/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <motion.div
            whileHover={{
              rotate: 15
            }}
            className={`p-2 rounded-full ${isSolid ? 'bg-forest text-cream' : 'bg-cream text-forest'}`}>
            
            <Leaf size={22} />
          </motion.div>
          <span
            className={`font-serif text-xl md:text-2xl font-bold tracking-tight leading-none ${isSolid ? 'text-forest' : 'text-cream'}`}>
            
            Sri Sai Millets
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
          link.to ?
          <Link
            key={link.name}
            to={link.to}
            className={`relative font-medium text-sm uppercase tracking-wider group ${isSolid ? 'text-forest/80 hover:text-forest' : 'text-cream/90 hover:text-cream'} ${location.pathname === link.to ? '!text-leaf' : ''}`}>
            
                {link.name}
                <span
              className={`absolute -bottom-1 left-0 h-[2px] bg-leaf transition-all duration-300 ${location.pathname === link.to ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            
              </Link> :

          <a
            key={link.name}
            href={link.hash}
            onClick={(e) => handleHashClick(e, link.hash!)}
            className={`relative font-medium text-sm uppercase tracking-wider group ${isSolid ? 'text-forest/80 hover:text-forest' : 'text-cream/90 hover:text-cream'}`}>
            
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-leaf transition-all duration-300 group-hover:w-full" />
              </a>

          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Auth buttons (desktop) */}
          <div className="hidden md:flex items-center gap-2">
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${isSolid ? 'text-forest hover:bg-forest/10' : 'text-cream hover:bg-cream/15'}`}>
              
              Login
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isSolid ? 'bg-forest text-cream hover:bg-leaf' : 'bg-cream text-forest hover:bg-leaf hover:text-cream'}`}>
              
              Sign Up
            </button>
          </div>

          <button
            className={`relative p-2 rounded-full transition-colors ${isSolid ? 'text-forest hover:bg-forest/10' : 'text-cream hover:bg-cream/20'}`}>
            
            <ShoppingCart size={22} />
            <span className="absolute top-0 right-0 bg-leaf text-cream text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden p-2 rounded-full ${isSolid ? 'text-forest' : 'text-cream'}`}
            onClick={() => setIsMobileMenuOpen(true)}>
            
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            x: '100%'
          }}
          animate={{
            x: 0
          }}
          exit={{
            x: '100%'
          }}
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 200
          }}
          className="fixed inset-0 z-50 bg-cream flex flex-col">
          
            <div className="p-6 flex justify-end">
              <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-forest bg-forest/10 rounded-full">
              
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col items-center justify-center flex-1 gap-6">
              {navLinks.map((link) =>
            link.to ?
            <Link
              key={link.name}
              to={link.to}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-serif text-3xl text-forest hover:text-leaf transition-colors">
              
                    {link.name}
                  </Link> :

            <a
              key={link.name}
              href={link.hash}
              onClick={(e) => handleHashClick(e, link.hash!)}
              className="font-serif text-3xl text-forest hover:text-leaf transition-colors">
              
                    {link.name}
                  </a>

            )}

              {/* Auth in mobile */}
              <div className="flex flex-col gap-3 w-3/4 max-w-xs mt-8">
                <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-forest text-forest font-medium">
                  <LogIn size={16} /> Login
                </button>
                <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-forest text-cream font-medium">
                  <UserPlus size={16} /> Sign Up
                </button>
              </div>
            </nav>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}