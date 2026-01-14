
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Utensils, Facebook, Mail, Phone } from 'lucide-react';
import { CONFIG } from '../config';
import SectionHeader from './SectionHeader';
import { fadeInUp } from '../utils';

export default function Testimonials() {
  return (
    <section id="avis" className="pt-20 pb-10 px-4 md:px-6 bg-[#FAFAFA]">
      <div className="max-w-4xl mx-auto mb-20">
        <SectionHeader title="Ils en parlent" subtitle="Vos retours me font chaud au cœur" centered />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CONFIG.content.testimonials.map((t, i) => (
            <motion.div 
              key={i} 
              {...fadeInUp} 
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(star => <Star key={star} size={14} className="text-yellow-400" fill="#FACC15" />)}
              </div>
              <p className="text-gray-600 italic mb-6 text-sm flex-grow">"{t.text}"</p>
              <div className="font-bold text-[#1E1E1E]">{t.author}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <footer className="max-w-7xl mx-auto border-t border-gray-200 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
           <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#1E1E1E] rounded-full flex items-center justify-center text-white">
                <Utensils size={16} />
              </div>
              <span className="font-black text-lg">L'ATELIER<span className="text-[#E85B8B]">.</span></span>
           </div>
           <p className="text-sm text-gray-500 text-center md:text-left">
             © 2024 L'Atelier de Marion. <br />
             Fait maison avec amour à Sasseville.
           </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
           <div className="flex gap-4">
             <a href={CONFIG.contact.facebook} className="p-3 bg-white rounded-full shadow-sm hover:text-[#E85B8B] transition-colors"><Facebook size={20} /></a>
             <a href={`mailto:${CONFIG.contact.email}`} className="p-3 bg-white rounded-full shadow-sm hover:text-[#E85B8B] transition-colors"><Mail size={20} /></a>
             <a href={`tel:${CONFIG.contact.phone}`} className="p-3 bg-white rounded-full shadow-sm hover:text-[#E85B8B] transition-colors"><Phone size={20} /></a>
           </div>
           <a href="#" className="text-xs font-bold text-gray-400 hover:text-gray-600">Mentions Légales</a>
        </div>
      </footer>
    </section>
  );
}
