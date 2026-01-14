
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { CONFIG } from '../config';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={`https://wa.me/${CONFIG.contact.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-lg flex items-center justify-center border-4 border-white cursor-pointer hover:shadow-green-500/30 transition-shadow"
    >
      <MessageCircle size={32} fill="white" className="text-white" />
      <span className="absolute right-full mr-4 bg-white text-gray-800 px-3 py-1 rounded-lg text-sm font-bold shadow-md whitespace-nowrap hidden md:block">
        Commander
      </span>
    </motion.a>
  );
}
