import React from 'react';
import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const posts = [
  { id: 1, img: 'https://images.unsplash.com/photo-1543806297-f5898d022b7a?q=80&w=600&auto=format&fit=crop', handle: '@drpepperfan' },
  { id: 2, img: 'https://images.unsplash.com/photo-1516880711640-ef7daf81bf38?q=80&w=600&auto=format&fit=crop', handle: '@gamingpro' },
  { id: 3, img: 'https://images.unsplash.com/photo-1520699049698-acd2fce18738?q=80&w=600&auto=format&fit=crop', handle: '@boldflavor' },
  { id: 4, img: 'https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?q=80&w=600&auto=format&fit=crop', handle: '@peppervibes' },
];

export default function SocialProof() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-drp-black uppercase tracking-tighter">
            The Pepper Community
          </h2>
          <p className="mt-2 text-drp-black/60 font-medium">
            Tag @drpepper and #23Flavors to be featured.
          </p>
        </div>
        <button className="h-12 px-6 bg-drp-black text-white hover:bg-drp-red transition-colors rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-2">
          <Instagram size={18} />
          Follow Us
        </button>
      </div>

      <div className="flex gap-4 px-6 md:px-12 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
        {posts.map((post, i) => (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            key={post.id}
            className="shrink-0 w-72 md:w-80 aspect-square rounded-3xl overflow-hidden relative group cursor-pointer snap-start"
          >
            <img src={post.img} alt="User post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 sepia-[.2] saturate-150" />
            
            {/* Overlay via Hover */}
            <div className="absolute inset-0 bg-drp-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <Instagram size={32} className="text-white" />
            </div>
            
            <div className="absolute bottom-4 left-4 right-4 bg-drp-black/60 backdrop-blur-md rounded-full px-4 py-2 text-white/90 text-sm font-medium border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 text-center">
              {post.handle}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
