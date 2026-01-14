
import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeader({ title, subtitle, centered = true }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      <motion.h2 
        {...fadeInUp}
        className="text-3xl md:text-5xl font-black text-[#1E1E1E] mb-4 tracking-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.1 }}
          className="text-[#E85B8B] font-bold uppercase tracking-widest text-sm"
        >
          {subtitle}
        </motion.div>
      )}
      <motion.div 
        {...fadeInUp} 
        className={`h-1.5 w-24 bg-[#E85B8B] rounded-full mt-6 ${centered ? 'mx-auto' : ''}`} 
      />
    </div>
  );
}
