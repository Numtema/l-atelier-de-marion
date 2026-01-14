
import React, { useState, useEffect } from 'react';
import { Utensils, Phone, Menu as MenuIcon, X, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { CONFIG } from '../config';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => setIsScrolled(latest > 50));
    return () => unsubscribe();
  }, [scrollY]);

  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Comment ça marche', href: '#comment' },
    { name: 'Menu', href: '#menu' },
    { name: 'Livraison', href: '#livraison' },
    { name: 'Avis', href: '#avis' },
  ];
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Logo Area */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#E85B8B] rounded-full flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
            <Utensils size={20} />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg md:text-xl tracking-tight leading-none text-[#1E1E1E]">L'ATELIER<span className="text-[#E85B8B]">.</span></span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#E85B8B]">De Marion</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-bold uppercase tracking-wider text-gray-600 hover:text-[#E85B8B] transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#E85B8B] transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a 
            href={`tel:${CONFIG.contact.phone.replace(/\s/g, '')}`} 
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E1E1E] text-white text-xs font-bold hover:bg-[#333] transition-all"
          >
            <Phone size={14} /> {CONFIG.contact.phone}
          </a>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden p-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors"
          >
            {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-bold text-gray-800 hover:text-[#E85B8B]"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-gray-100 my-2" />
              <a href={`https://wa.me/${CONFIG.contact.whatsapp}`} className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold">
                <MessageCircle size={20} /> Commander sur WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
