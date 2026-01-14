
import React from 'react';
import { motion } from 'framer-motion';
import { Facebook } from 'lucide-react';
import { CONFIG } from '../config';

export default function Gallery() {
  return (
    <section className="py-20 px-4 md:px-6 bg-[#1E1E1E] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">Quelques Réalisations</h2>
          <p className="opacity-60 max-w-2xl mx-auto">Miam ! Voici un aperçu de ce qui sort de mes fourneaux.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {CONFIG.images.gallery.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="aspect-square rounded-3xl overflow-hidden group relative"
            >
              <img 
                src={img} 
                alt="Plat Marion" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href={CONFIG.contact.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#E85B8B] hover:text-white font-bold transition-colors">
            <Facebook size={20} /> Voir plus de photos sur Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
