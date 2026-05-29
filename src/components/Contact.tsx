import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Instagram,
  Facebook,
  Twitter } from
'lucide-react';
export function Contact() {
  return (
    <section id="contact" className="py-24 bg-cream relative overflow-hidden">
      {/* Animated Wave Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-auto">
          <motion.path
            fill="#1f3d2b"
            fillOpacity="1"
            d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,138.7C672,128,768,160,864,186.7C960,213,1056,235,1152,218.7C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            initial={{
              y: 50
            }}
            animate={{
              y: [50, 30, 50]
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
              ease: 'easeInOut'
            }} />
          
        </svg>
      </div>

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
            className="font-serif text-4xl md:text-5xl font-bold text-forest mb-4">
            
            Get in Touch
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
            className="text-forest/70 max-w-2xl mx-auto">
            
            Have a question about our products or want to bulk order? We'd love
            to hear from you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Contact Info */}
          <div className="lg:col-span-2 bg-forest text-cream p-10 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-leaf/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-earth-light/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 h-full flex flex-col">
              <h3 className="font-serif text-3xl font-bold mb-8">
                Contact Information
              </h3>

              <div className="space-y-8 flex-1">
                <motion.div
                  whileHover={{
                    x: 5
                  }}
                  className="flex items-start gap-4">
                  
                  <MapPin className="text-leaf shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Our Location</h4>
                    <p className="text-cream/70 text-sm leading-relaxed">
                      123 Organic Farm Road,
                      <br />
                      Green Valley District,
                      <br />
                      Nature State, 12345
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{
                    x: 5
                  }}
                  className="flex items-start gap-4">
                  
                  <Phone className="text-leaf shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Call Us</h4>
                    <p className="text-cream/70 text-sm">
                      +1 (555) 123-4567
                      <br />
                      Mon-Fri, 9am-6pm
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{
                    x: 5
                  }}
                  className="flex items-start gap-4">
                  
                  <Mail className="text-leaf shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Email Us</h4>
                    <p className="text-cream/70 text-sm">
                      hello@milletra.com
                      <br />
                      support@milletra.com
                    </p>
                  </div>
                </motion.div>
              </div>

              <div className="flex gap-4 mt-12 pt-8 border-t border-cream/20">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-leaf transition-colors">
                  
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-leaf transition-colors">
                  
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-leaf transition-colors">
                  
                  <Twitter size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 p-10 md:p-12">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-forest">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-forest/10 focus:border-leaf focus:ring-2 focus:ring-leaf/20 outline-none transition-all"
                    placeholder="John" />
                  
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-forest">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-forest/10 focus:border-leaf focus:ring-2 focus:ring-leaf/20 outline-none transition-all"
                    placeholder="Doe" />
                  
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-forest">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-forest/10 focus:border-leaf focus:ring-2 focus:ring-leaf/20 outline-none transition-all"
                  placeholder="john@example.com" />
                
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-forest">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-forest/10 focus:border-leaf focus:ring-2 focus:ring-leaf/20 outline-none transition-all resize-none"
                  placeholder="How can we help you?" />
                
              </div>

              <motion.button
                whileHover={{
                  scale: 1.02
                }}
                whileTap={{
                  scale: 0.98
                }}
                className="w-full py-4 bg-forest text-cream rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-leaf transition-colors shadow-lg shadow-forest/20">
                
                Send Message
                <Send size={18} />
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>);

}