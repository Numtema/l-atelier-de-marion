
import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { CONFIG } from '../config';

export default function Delivery() {
  return (
    <section id="livraison" className="py-20 px-4 md:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center rounded-[3rem] bg-[#FCE7F0] p-8 md:p-16 overflow-hidden relative">
           
           <div className="relative z-10">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#E85B8B] mb-8 shadow-sm">
               <MapPin size={32} />
             </div>
             <h2 className="text-3xl md:text-5xl font-black text-[#1E1E1E] mb-6">{CONFIG.content.delivery.title}</h2>
             <p className="text-lg text-gray-700 mb-8 font-medium">{CONFIG.content.delivery.subtitle}</p>
             
             <div className="flex flex-wrap gap-3">
               {CONFIG.content.delivery.cities.map((city) => (
                 <span key={city} className="px-4 py-2 bg-white rounded-xl text-sm font-bold text-gray-600 shadow-sm border border-gray-100">
                   {city}
                 </span>
               ))}
               <span className="px-4 py-2 bg-transparent border border-[#E85B8B] text-[#E85B8B] rounded-xl text-sm font-bold">
                 Et alentours...
               </span>
             </div>

             <div className="mt-10">
               <a 
                 href={`https://wa.me/${CONFIG.contact.whatsapp}?text=Bonjour, livrez-vous à cette adresse :`} 
                 className="inline-flex items-center gap-3 font-black text-[#E85B8B] hover:text-[#1E1E1E] transition-colors"
               >
                 <span className="underline">Vérifier mon adresse sur WhatsApp</span> <ArrowRight size={18} />
               </a>
             </div>
           </div>

           <div className="relative h-full min-h-[300px] md:min-h-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              {/* Fake Map Image */}
              <img 
                src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&q=80&w=1000" 
                alt="Carte Sasseville" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                 <div className="bg-white px-6 py-3 rounded-full shadow-xl font-bold flex items-center gap-2 animate-bounce">
                   <MapPin size={18} className="text-[#E85B8B]" fill="#E85B8B" /> Sasseville (10km)
                 </div>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
}
