
import { Utensils, Truck, Heart, Clock, MapPin, Phone, ChefHat, Calendar } from 'lucide-react';

/**
 * CONFIGURATION DU SITE - L'ATELIER DE MARION
 */

export const CONFIG = {
  // --- Infos Contact ---
  contact: {
    whatsapp: "33643331057", // Format international sans le +
    phone: "06 43 33 10 57",
    email: "marionboulier02@outlook.fr",
    facebook: "https://www.facebook.com/latelierdemarion",
    location: "Sasseville, Normandie"
  },

  // --- Design & Thème ---
  theme: {
    colors: {
      primary: "#E85B8B", // Rose Signature (Marion)
      primaryLight: "#FCE7F0", // Rose très pâle pour les fonds
      secondary: "#1E1E1E", // Noir Charbon (Titres)
      accent: "#25D366", // Vert WhatsApp
      background: "#FAFAFA", // Blanc cassé (Fond site)
      surface: "#FFFFFF", // Blanc pur (Cartes)
      text: "#333333", // Gris foncé (Texte courant)
      muted: "#666666", // Gris moyen
    },
    animations: {
      duration: 0.6,
      stagger: 0.15,
    }
  },

  // --- Contenus Textuels ---
  content: {
    hero: {
      badge: "Cuisine Maison & Livraison Locale",
      titleLine1: "PLATS CUISINÉS",
      titleLine2: "LIVRÉS CHEZ VOUS",
      subtitle: "Sasseville & Alentours (≈ 10 km)",
      description: "Découvrez une cuisine généreuse et authentique, préparée avec passion par Marion. Commandez chaque semaine vos repas favoris, livrés directement à votre porte.",
      ctaPrimary: "COMMANDER (WHATSAPP)",
      ctaSecondary: "VOIR LE MENU",
    },
    
    steps: [
      {
        id: 1,
        title: "Découvrez le Menu",
        desc: "Chaque semaine, une nouvelle sélection de plats faits maison est publiée.",
        icon: "Calendar"
      },
      {
        id: 2,
        title: "Commandez Simplement",
        desc: "Envoyez votre choix par WhatsApp ou appelez-moi directement.",
        icon: "Phone"
      },
      {
        id: 3,
        title: "Livraison à Domicile",
        desc: "Je vous livre vos repas à Sasseville et dans un rayon de 10km.",
        icon: "Truck"
      }
    ],

    menu: {
      title: "À la Carte Cette Semaine",
      subtitle: "Des plats réconfortants qui changent au gré des saisons.",
      note: "Commande souhaitée avant le mercredi 18h pour la semaine suivante.",
      items: [
        { name: "La Vraie Tartiflette", desc: "Reblochon AOP, pommes de terre fondantes, lardons fumés.", price: "12,00€" },
        { name: "Lasagnes à la Bolognaise", desc: "Bœuf origine France, sauce tomate maison mijotée.", price: "11,50€" },
        { name: "Poulet au Curry & Coco", desc: "Émincé de volaille, lait de coco, riz basmati parfumé.", price: "12,50€" },
        { name: "Parmentier de Canard", desc: "Effiloché de confit de canard, purée maison au beurre.", price: "13,00€" },
        { name: "Quiche Lorraine Épaisse", desc: "Servie avec une salade verte vinaigrette maison.", price: "9,50€" }
      ]
    },

    delivery: {
      title: "Zone de Livraison",
      subtitle: "Je livre dans un rayon d'environ 10 km autour de Sasseville.",
      cities: [
        "Sasseville",
        "Cany-Barville",
        "Veulettes-sur-Mer",
        "Saint-Valery-en-Caux",
        "Paluel",
        "Ocqueville",
        "Butot-Vénesville"
      ]
    },

    testimonials: [
      { text: "Des portions généreuses et un goût comme à la maison. Idéal quand on rentre tard !", author: "Sophie L." },
      { text: "Marion est adorable et sa tartiflette est une tuerie. Je recommande !", author: "Marc D." },
      { text: "Parfait pour mes parents qui ne peuvent plus cuisiner tous les jours.", author: "Julie T." }
    ]
  },

  // --- Images (Unsplash placeholders qualitatifs) ---
  images: {
    hero: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=2000", // Plats conviviaux sur table
    gallery: [
      "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&q=80&w=800", // Lasagnes
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800", // Curry
      "https://images.unsplash.com/photo-1628268994187-5f35d53d9e04?auto=format&fit=crop&q=80&w=800", // Quiche
      "https://images.unsplash.com/photo-1576402187878-974f70c890a5?auto=format&fit=crop&q=80&w=800", // Dessert
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&q=80&w=800", // Tartine/Entrée
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800"  // Viande sauce
    ]
  }
};
