
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Phone, Truck } from 'lucide-react';
import { CONFIG } from '../config';
import SectionHeader from './SectionHeader';
import { fadeInUp, staggerContainer } from '../utils';

export default function HowItWorks() {
  return (
    <section id="comment" className="py-20 px-4 md:px-6 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Comment ça marche ?" subtitle="Simple, Rapide, Délicieux" centered />
        
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {CONFIG.content.steps.map((step) => (
            <motion.div 
              key={step.id}
              variants={fadeInUp}
              className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-gray-100 border border-gray-100 text-center relative group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-20 h-20 mx-auto bg-[#FCE7F0] rounded-full flex items-center justify-center text-[#E85B8B] mb-8 group-hover:scale-110 transition-transform">
                {step.icon === 'Calendar' && <Calendar size={36} />}
                {step.icon === 'Phone' && <Phone size={36} />}
                {step.icon === 'Truck' && <Truck size={36} />}
              </div>
              <div className="absolute top-8 right-8 text-6xl font-black text-gray-50 opacity-50 select-none">
                {step.id}
              </div>
              <h3 className="text-xl font-black mb-4 text-[#1E1E1E]">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
