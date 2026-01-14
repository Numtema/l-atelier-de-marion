
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Clock } from 'lucide-react';
import { CONFIG } from '../config';
import SectionHeader from './SectionHeader';
import { fadeInUp } from '../utils';

export default function Menu() {
  return (
    <section id="menu" className="py-20 px-4 md:px-6 relative overflow-hidden">
      {/* Decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FCE7F0] rounded-full blur-[100px] -z-10 opacity-60 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left: Audience & Pitch */}
          <div className="lg:col-span-5">
            <SectionHeader title="Pour qui je cuisine ?" subtitle="L'Atelier de Marion" centered={false} />
            <div className="space-y-8">
              {[
                { title: "Ceux qui rentrent tard", desc: "Après une longue journée de travail, mettez les pieds sous la table." },
                { title: "Les Seniors & Aidants", desc: "Une solution fiable pour des repas équilibrés livrés avec le sourire." },
                { title: "Les Gourmands", desc: "Pour tous ceux qui aiment la bonne cuisine mais n'ont pas le temps." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  {...fadeInUp}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 items-start"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1E1E1E] flex items-center justify-center text-white shrink-0 mt-1">
                    <Heart size={20} fill="#E85B8B" stroke="#E85B8B" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#1E1E1E] mb-1">{item.title}</h4>
                    <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div {...fadeInUp} className="mt-12 p-6 bg-[#FCE7F0] rounded-3xl border border-[#E85B8B]/20">
              <p className="text-[#E85B8B] font-bold italic text-center">
                "Ma mission : vous faire redécouvrir le plaisir de manger maison, sans les contraintes."
              </p>
            </motion.div>
          </div>

          {/* Right: The Menu Card */}
          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 relative">
              {/* Header Carte */}
              <div className="bg-[#1E1E1E] p-8 md:p-10 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                <h3 className="text-3xl md:text-4xl font-black mb-2 relative z-10">{CONFIG.content.menu.title}</h3>
                <p className="opacity-70 relative z-10">{CONFIG.content.menu.subtitle}</p>
              </div>

              {/* Items */}
              <div className="p-8 md:p-12 space-y-8">
                {CONFIG.content.menu.items.map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row justify-between sm:items-end gap-2 border-b border-dashed border-gray-200 pb-4 last:border-0 last:pb-0">
                    <div>
                      <h4 className="text-xl font-bold text-[#1E1E1E]">{item.name}</h4>
                      <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                    </div>
                    <span className="text-xl font-black text-[#E85B8B] whitespace-nowrap">{item.price}</span>
                  </div>
                ))}
              </div>

              {/* Footer Carte */}
              <div className="bg-[#F9F9F9] p-6 text-center border-t border-gray-100">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 mb-4">
                  <Clock size={16} /> {CONFIG.content.menu.note}
                </div>
                <a 
                  href={`https://wa.me/${CONFIG.contact.whatsapp}?text=Bonjour Marion, je souhaite commander :`} 
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full py-4 rounded-2xl bg-[#E85B8B] text-white font-black text-lg hover:bg-[#d64a7b] transition-colors shadow-lg shadow-[#E85B8B]/20"
                >
                  PASSER COMMANDE
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
