import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Twitter, Instagram, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-drp-black text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-drp-red-dark blur-[150px] rounded-full opacity-20 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-none mb-6"
            >
              Want <br/>
              <span className="text-drp-red">Free</span> Soda?
            </motion.h2>
            <p className="text-white/60 mb-8 max-w-md font-medium text-lg lg:text-xl">
              Join the Pepper Pack. Get exclusive merch, early access to new flavors, and a birthday reward.
            </p>
            
            <form className="flex gap-2 max-w-md relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-white/5 border border-white/20 rounded-full h-14 px-6 text-white placeholder-white/40 focus:outline-none focus:border-drp-red focus:bg-white/10 transition-colors"
                required
              />
              <button 
                type="submit"
                className="w-14 h-14 bg-drp-red hover:bg-drp-red-light transition-colors rounded-full flex items-center justify-center shrink-0"
              >
                <ArrowRight size={20} className="text-white" />
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 pt-4">
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-drp-red-light text-sm mb-6">Shop</h4>
              <ul className="space-y-4 text-white/70 font-medium">
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">All Products</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Zero Sugar</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Apparel</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Accessories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-drp-red-light text-sm mb-6">Explore</h4>
              <ul className="space-y-4 text-white/70 font-medium">
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">23 Flavors</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Our Story</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Careers</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Pepper Pack</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-drp-red-light text-sm mb-6">Help</h4>
              <ul className="space-y-4 text-white/70 font-medium">
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Contact Us</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">FAQ</a></li>
                <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Store Locator</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-display font-bold tracking-tighter text-white">DR PEPPER</div>
          
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-drp-red transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-drp-red transition-colors">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-drp-red transition-colors">
              <Youtube size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-drp-red transition-colors">
              <Facebook size={18} />
            </a>
          </div>

          <div className="flex items-center gap-6 text-sm text-white/40 font-medium font-sans">
            <a href="#" className="hover:text-white/80 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/80 transition-colors">Terms of Use</a>
            <span>© 2026 Dr Pepper/Seven Up, Inc.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
