
import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, MessageCircle, ArrowRight } from 'lucide-react';
import { CONFIG } from '../config';

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={CONFIG.images.hero} 
          alt="Plats cuisinés maison" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E85B8B] text-white text-xs font-bold uppercase tracking-widest mb-8">
            <ChefHat size={14} /> {CONFIG.content.hero.badge}
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-8">
            {CONFIG.content.hero.titleLine1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E85B8B] to-pink-200">
              {CONFIG.content.hero.titleLine2}
            </span>
          </h1>
          
          <p className="text-lg md:text-xl font-medium opacity-90 mb-2 leading-relaxed">
            {CONFIG.content.hero.subtitle}
          </p>
          <p className="text-base md:text-lg opacity-70 mb-10 max-w-lg">
            {CONFIG.content.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={`https://wa.me/${CONFIG.contact.whatsapp}`} 
              className="px-8 py-4 bg-[#25D366] hover:bg-[#1faa52] text-white rounded-full font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-green-900/20"
            >
              <MessageCircle size={20} /> {CONFIG.content.hero.ctaPrimary}
            </a>
            <a 
              href="#menu" 
              className="px-8 py-4 bg-white text-black hover:bg-gray-100 rounded-full font-bold flex items-center justify-center gap-3 transition-all"
            >
              {CONFIG.content.hero.ctaSecondary} <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-1">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30L60 35C120 40 240 50 360 55C480 60 600 60 720 50C840 40 960 20 1080 15C1200 10 1320 20 1380 25L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V30Z" fill="#FAFAFA"/>
        </svg>
      </div>
    </section>
  );
}
