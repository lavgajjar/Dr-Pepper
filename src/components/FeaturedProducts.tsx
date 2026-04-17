import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Dr Pepper Original',
    desc: 'The iconic 23 flavors.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop',
    color: 'bg-drp-red',
    tag: 'Classic'
  },
  {
    id: 2,
    name: 'Strawberries & Cream',
    desc: 'A smooth, sweet twist.',
    image: 'https://images.unsplash.com/photo-1629855581163-718de60dcac4?q=80&w=600&auto=format&fit=crop',
    color: 'bg-[#C23C5E]',
    tag: 'New'
  },
  {
    id: 3,
    name: 'Dr Pepper Zero Sugar',
    desc: 'Zero sugar, same 23 flavors.',
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=600&auto=format&fit=crop',
    color: 'bg-[#1A1A1A]',
    tag: 'Zero'
  }
];

export default function FeaturedProducts() {
  return (
    <section id="products" className="py-32 bg-drp-cream relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-6xl font-display font-bold text-drp-black uppercase tracking-tighter"
          >
            Pick Your Poison
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-drp-black/60 font-medium max-w-2xl mx-auto text-lg"
          >
            Stock up on the classics or try something dangerously new. 
            Delivered straight to your door.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 ${p.color} opacity-10 rounded-bl-full transition-transform duration-500 group-hover:scale-150`} />
              
              <div className="relative z-10">
                <span className={`inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white ${p.color} rounded-full`}>
                  {p.tag}
                </span>
                
                <div className="my-8 aspect-square flex justify-center items-center relative">
                  <motion.img 
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    src={p.image} 
                    alt={p.name} 
                    className="w-3/4 max-h-full object-cover rounded-xl shadow-lg saturate-150 mix-blend-multiply" 
                  />
                </div>

                <h3 className="text-2xl font-display font-bold text-drp-black uppercase leading-tight mb-2">
                  {p.name}
                </h3>
                <p className="text-drp-black/60 font-medium text-sm mb-6 h-10">
                  {p.desc}
                </p>

                <div className="flex items-center justify-between">
                  {/* Fake price just for visual */}
                  <span className="font-display font-bold text-xl">$5.99</span>
                  <button className="h-12 px-6 bg-drp-black text-white hover:bg-drp-red transition-colors rounded-full font-bold uppercase text-xs tracking-widest flex items-center gap-2">
                    <ShoppingCart size={16} />
                    Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="text-drp-black border-b-2 border-drp-black pb-1 hover:text-drp-red hover:border-drp-red transition-colors font-display font-bold uppercase tracking-widest">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
