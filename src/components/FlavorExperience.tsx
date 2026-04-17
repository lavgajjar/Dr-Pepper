import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const flavorNotes = [
  'Amaretto', 'Almond', 'Blackberry', 'Black Licorice', 'Caramel', 'Carrot', 'Clove', 'Cherry',
  'Cola', 'Ginger', 'Juniper', 'Lemon', 'Molasses', 'Nutmeg', 'Orange', 'Prune', 'Plum', 'Pepper',
  'Root Beer', 'Rum', 'Raspberry', 'Tomato', 'Vanilla'
];

export default function FlavorExperience() {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} id="23-flavors" className="py-32 bg-drp-black text-white relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
        <span className="text-[40rem] font-display font-bold text-drp-red leading-none -translate-x-1/4">23</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-drp-red-light font-display font-bold uppercase tracking-widest text-sm mb-4"
          >
            <span className="w-8 h-[2px] bg-drp-red-light" />
            The Secret Formula
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-6"
          >
            23 Authentic <br/> <span className="text-drp-red">Flavors.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-lg mx-auto lg:mx-0 text-lg font-medium mb-8"
          >
            It's not a cola. It's not a root beer or an active fruit flavor. It's a unique blend of 23 flavors that creates a taste unlike any other. Hover to explore the legendary components.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="h-14 px-8 border border-white/20 hover:border-white hover:bg-white hover:text-drp-black transition-colors rounded-full font-display font-bold uppercase tracking-widest text-sm"
          >
            Take The Flavor Quiz
          </motion.button>
        </div>

        <div className="flex-1 w-full max-w-xl">
          <motion.div style={{ y }} className="flex flex-wrap justify-center lg:justify-start gap-3">
            {flavorNotes.map((note, index) => (
              <motion.div
                key={note}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ 
                  scale: 1.1, 
                  backgroundColor: '#711F24', 
                  color: '#ffffff',
                  borderColor: '#711F24'
                }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  opacity: { delay: index * 0.02, duration: 0.4 },
                  scale: { delay: index * 0.02, duration: 0.4 },
                  hover: { duration: 0.2 }
                }}
                className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/60 font-medium text-sm cursor-pointer select-none transition-colors"
              >
                {note}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
