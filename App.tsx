
import React from 'react';
import { useScroll, useSpring, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Delivery from './components/Delivery';
import Testimonials from './components/Testimonials';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#333] font-sans selection:bg-[#E85B8B] selection:text-white overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-[#E85B8B] z-[60] origin-left" style={{ scaleX }} />
      
      {/* Global Navigation */}
      <Navbar />
      <FloatingWhatsApp />

      {/* Main Sections */}
      <Hero />
      <HowItWorks />
      <Menu />
      <Gallery />
      <Delivery />
      <Testimonials />
    </div>
  );
}
