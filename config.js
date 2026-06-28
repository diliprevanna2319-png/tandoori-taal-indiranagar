/* =====================================================================
   RESTAURANT CONFIG — edit ONLY this file to spin up a new restaurant.
   The whole page is generated from the object below.
   ===================================================================== */
const RESTAURANT = {
  /* --- identity --- */
  shortName: "Tandoori Taal",
  tagline: "North Indian Kitchen",
  cuisine: "Punjabi & Tandoor Kitchen",   // shown in hero + footer
  area: "Indiranagar",
  city: "Bengaluru",

  /* --- proof --- */
  rating: "4.3",
  reviews: "850",
  award: "Best North Indian 2025",        // hero badge (set "" to hide)

  /* --- contact ---
     whatsapp: international format, digits only. Leave '910000000000'
     to keep DEMO MODE (Reserve shows a sample toast). */
  whatsapp: "919611821193",               // Dilip's number — change to the restaurant's at go-live
  phone: "+91 96118 21193",

  /* --- location --- */
  addressLines: [
    "No. 1088, 2nd Floor,",
    "12th Main Road, 4th Cross,",
    "Indiranagar, Bengaluru 560008"
  ],
  hours: "12:30–3:30 PM · 7:00–11:00 PM",
  costForTwo: "₹900 for two",
  mapQuery: "12th Main Road Indiranagar Bangalore",

  /* --- copy --- */
  heroSub: "Smoky tandoor, slow-cooked curries and breads straight from the " +
           "oven — honest Punjabi cooking, no preservatives, on 12th Main. " +
           "{area}'s table for the real thing.",

  /* --- menu sections (also fill the reservation note) --- */
  menu: [
    { emoji: "🍢", title: "Tandoori & Kebabs", desc: "Murgh tikka, seekh kebab, tandoori chicken — charred over live coals.", price: "from ₹280" },
    { emoji: "🍛", title: "Curries & Dal",     desc: "Butter chicken, dal makhani, paneer lababdar — slow-simmered, rich.", price: "from ₹240" },
    { emoji: "🫓", title: "Breads",            desc: "Butter naan, laccha paratha, tandoori roti — fresh from the tandoor.", price: "from ₹45" },
    { emoji: "🍚", title: "Biryani & Rice",    desc: "Dum biryani, jeera rice, pulao — fragrant and generous.", price: "from ₹260" },
    { emoji: "🥘", title: "Starters",          desc: "Veg & non-veg appetisers to begin the feast.", price: "from ₹180" },
    { emoji: "🍮", title: "Desserts",          desc: "Gulab jamun, kulfi, phirni — the sweet finish.", price: "from ₹120" }
  ],

  /* --- gallery (first image = large tile). Royalty-free Pexels —
     swap for the restaurant's real food photos before launch. --- */
  gallery: [
    { src: "https://images.pexels.com/photos/12377231/pexels-photo-12377231.jpeg?auto=compress&cs=tinysrgb&w=900", caption: "Tandoori Platter" },
    { src: "https://images.pexels.com/photos/9001223/pexels-photo-9001223.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "Rich Curries" },
    { src: "https://images.pexels.com/photos/9738983/pexels-photo-9738983.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "Fresh from the Tandoor" },
    { src: "https://images.pexels.com/photos/6544376/pexels-photo-6544376.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "Dum Biryani" },
    { src: "https://images.pexels.com/photos/9345647/pexels-photo-9345647.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "Sizzling Starters" },
    { src: "https://images.pexels.com/photos/11256670/pexels-photo-11256670.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "Sweet Endings" }
  ],

  /* --- testimonials (swap for real Google/Zomato reviews) --- */
  testimonials: [
    { text: "The butter chicken and dal makhani are the best I've had in Indiranagar. Period.", author: "Arjun M.", stars: 5 },
    { text: "Tandoori platter was smoky perfection. Generous portions, fair price.", author: "Sneha K.", stars: 5 },
    { text: "Booked a family dinner — warm service, fresh naan kept coming. Loved it.", author: "Rahul D.", stars: 5 },
    { text: "Cozy spot on 12th Main. The biryani is fragrant and full of flavour.", author: "Meera S.", stars: 4 }
  ],

  theme: null
};

/* expose to the render engine (do not remove) */
window.RESTAURANT = RESTAURANT;
