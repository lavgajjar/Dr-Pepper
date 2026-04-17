import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-[100svh] bg-drp-red flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y: y1 }} className="absolute -top-20 -left-20 w-96 h-96 bg-drp-red-dark blur-3xl rounded-full opacity-50" />
        <motion.div style={{ y: y2 }} className="absolute bottom-10 -right-20 w-[30rem] h-[30rem] bg-drp-red-light blur-3xl rounded-full opacity-40" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSkiLz48L3N2Zz4=')] opacity-20" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-24 w-full">
        <motion.div 
          style={{ opacity }}
          className="flex-1 text-center lg:text-left mt-10 lg:mt-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-drp-black/20 backdrop-blur-sm border border-white/10 text-white/90 text-sm font-medium tracking-widest uppercase mb-6"
          >
            The Original Blend
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl lg:text-[8rem] font-display font-bold text-white leading-[0.9] tracking-tighter mix-blend-overlay"
          >
            NOTHING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-drp-cream mix-blend-normal">COMPARES</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 text-lg md:text-xl text-white/80 max-w-lg mx-auto lg:mx-0 font-medium"
          >
            23 distinct flavors. One unmistakable taste. Dive into the boldest soda experience ever created.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button className="h-14 px-8 bg-drp-black text-white hover:bg-white hover:text-drp-black transition-colors rounded-full font-display font-bold uppercase tracking-widest text-sm flex items-center gap-2 group w-full sm:w-auto justify-center">
              Get Yours
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="h-14 px-8 bg-transparent text-white border border-white/30 hover:border-white transition-colors rounded-full font-display font-bold uppercase tracking-widest text-sm w-full sm:w-auto justify-center">
              Explore 23 Flavors
            </button>
          </motion.div>
        </motion.div>

        {/* Hero Image / 3D Can Illusion */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 relative w-full max-w-md lg:max-w-none flex justify-center"
        >
          {/* Simulated can image using a placeholder block but styled, ideally a 3D translucent asset */}
          <div className="relative w-64 h-[450px] md:w-80 md:h-[550px]">
            <img 
               src="https://images.unsplash.com/photo-1629855581163-718de60dcac4?q=80&w=800&auto=format&fit=crop" 
               alt="Dr Pepper Can" 
               className="w-full h-full object-cover rounded-[50px] shadow-2xl brightness-110 sepia-[.1] hue-rotate-[340deg] saturate-[1.5]"
               style={{ clipPath: 'polygon(0 5%, 100% 0, 100% 95%, 0 100%)' }}
            />
            {/* Fizz particles overlay */}
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full mix-blend-overlay"
                initial={{ 
                  x: Math.random() * 300 - 150, 
                  y: Math.random() * 500, 
                  opacity: 0, 
                  scale: Math.random() * 2 
                }}
                animate={{ 
                  y: -50 - Math.random() * 100, 
                  opacity: [0, 1, 0] 
                }}
                transition={{ 
                  duration: 2 + Math.random() * 2, 
                  repeat: Infinity, 
                  delay: Math.random() * 2 
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs font-medium uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white" 
          />
        </div>
      </motion.div>
    </section>
  );
}
