import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowRight, 
  Search, 
  User, 
  Settings, 
  X, 
  CheckCircle, 
  Heart, 
  Leaf, 
  MapPin, 
  Phone, 
  Instagram, 
  Smile, 
  MessageCircle, 
  Home, 
  PartyPopper, 
  Users, 
  Calendar,
  CreditCard,
  Truck,
  ChefHat,
  Facebook,
  Twitter,
  ChevronUp,
  Info,
  AlertCircle,
  UtensilsCrossed
} from 'lucide-react';

// --- FONTS & STYLES ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Inter:wght@400;500;600&family=Ramabhadra&display=swap');
    
    html { scroll-behavior: smooth; }
    
    /* Lenis Recommended CSS */
    html.lenis, html.lenis body {
      height: auto;
    }
    .lenis.lenis-smooth {
      scroll-behavior: auto !important;
    }
    .lenis.lenis-smooth [data-lenis-prevent] {
      overscroll-behavior: contain;
    }
    .lenis.lenis-stopped {
      overflow: hidden;
    }
    .lenis.lenis-scrolling iframe {
      pointer-events: none;
    }

    body { font-family: 'Inter', sans-serif; background-color: #f8fafc; color: #1e293b; overflow-x: hidden; }
    h1, h2, h3, h4, h5, .font-heading { font-family: 'Poppins', sans-serif; }
    
    /* Custom Telugu Font Class */
    .font-telugu { font-family: 'Ramabhadra', sans-serif; }
    
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: #fff; }
    ::-webkit-scrollbar-thumb { background: #16a34a; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #15803d; }
    
    .hide-scrollbar::-webkit-scrollbar { display: none; }
    .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

    .animate-fade-in-up {
      animation: fadeInUp 0.8s ease-out forwards;
    }

    .animate-slide-in-right {
      animation: slideInRight 0.3s ease-out forwards;
    }
    
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }

    .animate-bounce-slow {
      animation: bounce 3s infinite;
    }
    
    /* Custom Toggle Switch */
    .toggle-checkbox:checked {
      right: 0;
      border-color: #16a34a;
    }
    .toggle-checkbox:checked + .toggle-label {
      background-color: #16a34a;
    }
  `}</style>
);

// --- SEO HOOK ---
const usePageSEO = (title, description, keywords) => {
  useEffect(() => {
    // Update Title
    document.title = `${title} | HealthyKitchens`;

    // Update Meta Description
    let metaDesc = document.querySelector("meta[name='description']");
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;

    // Update Keywords (Optional but good for legacy SEO)
    let metaKeywords = document.querySelector("meta[name='keywords']");
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.content = keywords || "healthy food, home cooked, delivery, catering, indian food";

  }, [title, description, keywords]);
};

// --- SCHEMA MARKUP (JSON-LD) ---
const SchemaMarkup = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "HealthyKitchens",
    "image": "https://images.unsplash.com/photo-1544025162-d76690b67f14",
    "description": "Authentic home-cooked meals served with love. Zero preservatives, 100% fresh ingredients.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Healthy Lane, Cyber City",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "500081",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 17.440081,
      "longitude": 78.348915
    },
    "telephone": "+919876543210",
    "priceRange": "₹₹",
    "servesCuisine": "Indian, South Indian, Andhra"
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify(schemaData)}
    </script>
  );
};

// --- MOCK DATA ---
const INITIAL_MENU = [
  // --- BREAKFAST ---
  { id: 1, name: "Guntur Idly (5 pcs)", price: 50, category: "Breakfast", subCategory: "Idly", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600", description: "Steamed fluffy rice cakes served with chutney and sambar.", rating: 4.5 },
  { id: 2, name: "Ghee Sambar Idly", price: 70, category: "Breakfast", subCategory: "Idly", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=600", description: "Mini idlies immersed in aromatic lentil soup.", rating: 4.8 },
  { id: 3, name: "Podi Idly", price: 70, category: "Breakfast", subCategory: "Idly", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600", description: "Tossed in spicy gun powder and desi ghee.", rating: 4.7 },
  { id: 4, name: "Plain Pesarattu (2 pcs)", price: 50, category: "Breakfast", subCategory: "Dosa", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&q=80&w=600", description: "Green gram savory crepes.", rating: 4.6 },
  { id: 5, name: "Dosa (2 pcs)", price: 60, category: "Breakfast", subCategory: "Dosa", image: "https://images.unsplash.com/photo-1668236368031-0051114b30e0?auto=format&fit=crop&q=80&w=600", description: "Crispy golden roasted crepes.", rating: 4.9 },
  { id: 6, name: "Onion Dosa (2 pcs)", price: 60, category: "Breakfast", subCategory: "Dosa", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600", description: "Dosa topped with chopped onions and chillies.", rating: 4.4 },
  { id: 7, name: "Ghee Karam Dosa (2 pcs)", price: 70, category: "Breakfast", subCategory: "Dosa", image: "https://images.unsplash.com/photo-1668236368031-0051114b30e0?auto=format&fit=crop&q=80&w=600", description: "Spicy roasted dosa with ghee aroma.", rating: 4.8 },
  { id: 8, name: "Egg Dosa (2 pcs)", price: 100, category: "Breakfast", subCategory: "Dosa", image: "https://images.unsplash.com/photo-1505253149613-112d21d9f6a9?auto=format&fit=crop&q=80&w=600", description: "Dosa spread with beaten egg and spices.", rating: 4.7 },
  { id: 9, name: "Vada (3 pcs)", price: 50, category: "Breakfast", subCategory: "Vada", image: "https://images.unsplash.com/photo-1606472403970-2a81878d6728?auto=format&fit=crop&q=80&w=600", description: "Crispy lentil donuts.", rating: 4.5 },
  { id: 10, name: "Sambar Vada", price: 70, category: "Breakfast", subCategory: "Vada", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600", description: "Vadas soaked in flavorful lentil soup.", rating: 4.8 },
  { id: 11, name: "Dahi Vada", price: 100, category: "Breakfast", subCategory: "Vada", image: "https://images.unsplash.com/photo-1683610931557-a98293774681?auto=format&fit=crop&q=80&w=600", description: "Vadas soaked in seasoned yogurt.", rating: 4.6 },
  { id: 12, name: "Poori (2 pcs)", price: 80, category: "Breakfast", subCategory: "Rotis", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600", description: "Deep fried wheat bread with potato curry.", rating: 4.7 },
  { id: 13, name: "Chapathi (2 pcs)", price: 80, category: "Breakfast", subCategory: "Rotis", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600", description: "Whole wheat flatbread.", rating: 4.5 },
  
  // --- LUNCH/DINNER ---
  { id: 14, name: "Chicken Fry Piece Biryani", price: 200, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600", description: "Aromatic basmati rice with spicy fried chicken.", rating: 4.8, isBestseller: true },
  { id: 15, name: "Special Chicken Biryani w Egg", price: 250, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600", description: "Chef special biryani with boneless chicken and egg.", rating: 5.0, isBestseller: true },
  { id: 16, name: "Chicken Dum Biryani", price: 200, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=600", description: "Traditional hyderabadi dum style biryani.", rating: 4.7 },
  { id: 17, name: "Paneer Biryani", price: 200, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&q=80&w=600", description: "Vegetarian delight with marinated paneer cubes.", rating: 4.5 },
  { id: 18, name: "Mushroom Biryani", price: 200, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1516685018646-549198525c1b?auto=format&fit=crop&q=80&w=600", description: "Spicy mushroom masala layered with rice.", rating: 4.6 },
  { id: 19, name: "Egg Biryani", price: 200, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=600", description: "Flavorful rice cooked with boiled eggs.", rating: 4.4 },
  { id: 20, name: "Prawns Biryani", price: 280, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&q=80&w=600", description: "Exotic biryani with juicy prawns.", rating: 4.9 },
  { id: 21, name: "Gutti Vankay Biryani", price: 200, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=600", description: "Stuffed brinjal curry mixed with aromatic rice.", rating: 4.6 },
  { id: 22, name: "Ulavacharu Biryani", price: 200, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=600", description: "Tangy horsegram soup infused biryani.", rating: 4.7 },
  { id: 23, name: "Mixed Veg Biryani", price: 250, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&q=80&w=600", description: "Loaded with fresh garden vegetables.", rating: 4.5 },
  { id: 24, name: "Kaju Biryani", price: 250, category: "Lunch/Dinner", subCategory: "Biryani", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600", description: "Rich biryani with roasted cashews.", rating: 4.8 },
  { id: 25, name: "Veg Fried Rice Schezwan", price: 120, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600", description: "Spicy schezwan style stir fried rice.", rating: 4.3 },
  { id: 26, name: "Jeera Rice", price: 120, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1616645258469-ec681c17f3ee?auto=format&fit=crop&q=80&w=600", description: "Basmati rice tempered with cumin seeds.", rating: 4.4 },
  { id: 27, name: "Corn Rice", price: 120, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1603133872878-684f571d70f2?auto=format&fit=crop&q=80&w=600", description: "Sweet corn stir fried rice.", rating: 4.2 },
  { id: 28, name: "Tomato Rice", price: 120, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1616645258469-ec681c17f3ee?auto=format&fit=crop&q=80&w=600", description: "Tangy spiced tomato rice.", rating: 4.3 },
  { id: 29, name: "Gobi Rice", price: 120, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600", description: "Cauliflower florets tossed with rice.", rating: 4.5 },
  { id: 30, name: "Baby Corn Rice", price: 120, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1603133872878-684f571d70f2?auto=format&fit=crop&q=80&w=600", description: "Crunchy baby corn fried rice.", rating: 4.4 },
  { id: 31, name: "Pudina Rice", price: 120, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1616645258469-ec681c17f3ee?auto=format&fit=crop&q=80&w=600", description: "Mint flavored aromatic rice.", rating: 4.3 },
  { id: 32, name: "Kothimeera Rice", price: 120, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1616645258469-ec681c17f3ee?auto=format&fit=crop&q=80&w=600", description: "Coriander flavored rice.", rating: 4.2 },
  { id: 33, name: "Gangura Rice", price: 120, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1616645258469-ec681c17f3ee?auto=format&fit=crop&q=80&w=600", description: "Sorrel leaves tangy rice.", rating: 4.6 },
  { id: 34, name: "Mushroom Fried Rice", price: 150, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600", description: "Stir fry with fresh mushrooms.", rating: 4.7 },
  { id: 35, name: "Egg Fried Rice", price: 150, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1603133872878-684f571d70f2?auto=format&fit=crop&q=80&w=600", description: "Scrambled egg tossed rice.", rating: 4.5 },
  { id: 36, name: "Chicken Fried Rice", price: 150, category: "Lunch/Dinner", subCategory: "Fried Rice", image: "https://images.unsplash.com/photo-1603133872878-684f571d70f2?auto=format&fit=crop&q=80&w=600", description: "Classic street style chicken fried rice.", rating: 4.8 },

  // --- PICKLES (250g) ---
  { id: 37, name: "Chicken Boneless Pickle (250g)", price: 218, category: "Pickles", subCategory: "Non-Veg", image: "https://images.unsplash.com/photo-1621315271771-16c675e55957?auto=format&fit=crop&q=80&w=600", description: "Spicy and tangy boneless chicken pickle.", rating: 4.8 },
  { id: 38, name: "Chicken Bones Pickle (250g)", price: 260, category: "Pickles", subCategory: "Non-Veg", image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&q=80&w=600", description: "Traditional bone-in chicken pickle.", rating: 4.7 },
  { id: 39, name: "Gongura Chicken Pickle (250g)", price: 290, category: "Pickles", subCategory: "Non-Veg", image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&q=80&w=600", description: "Chicken pickle with the sour tang of gongura leaves.", rating: 4.9 },
  { id: 40, name: "Prawns Pickle (250g)", price: 300, category: "Pickles", subCategory: "Non-Veg", image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=600", description: "Fresh prawns pickled in aromatic spices.", rating: 4.8 },
  { id: 41, name: "Mutton Pickle (250g)", price: 320, category: "Pickles", subCategory: "Non-Veg", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600", description: "Tender mutton chunks pickled to perfection.", rating: 4.9 },
  { id: 42, name: "Tomato Pickle (250g)", price: 150, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1626509652376-6e6797973924?auto=format&fit=crop&q=80&w=600", description: "Sun-dried tomato pickle.", rating: 4.5 },
  { id: 43, name: "Mango Pickle (250g)", price: 180, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1621315271771-16c675e55957?auto=format&fit=crop&q=80&w=600", description: "Classic raw mango avakaya.", rating: 4.9 },
  { id: 44, name: "Sweet Mango Pickle (250g)", price: 190, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1589135232629-e6f5cb09504c?auto=format&fit=crop&q=80&w=600", description: "Sweet and sour mango delight.", rating: 4.6 },
  { id: 45, name: "Garlic Mango Pickle (250g)", price: 200, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1621315271771-16c675e55957?auto=format&fit=crop&q=80&w=600", description: "Mango pickle infused with garlic cloves.", rating: 4.7 },
  { id: 46, name: "Allam (Ginger) Mango Pickle (250g)", price: 195, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1621315271771-16c675e55957?auto=format&fit=crop&q=80&w=600", description: "Mango pickle with a ginger kick.", rating: 4.6 },
  { id: 47, name: "Drumstick Pickle (250g)", price: 170, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1596386461350-32636b2ae0a4?auto=format&fit=crop&q=80&w=600", description: "Unique and flavorful drumstick pickle.", rating: 4.5 },
  { id: 48, name: "Red Chilli Pickle (250g)", price: 160, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600", description: "Spicy pandu mirchi pickle.", rating: 4.8 },
  { id: 49, name: "Amla Pickle (250g)", price: 165, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600", description: "Healthy gooseberry pickle.", rating: 4.7 },
  { id: 50, name: "Gongura Pickle (250g)", price: 180, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&q=80&w=600", description: "Tangy sorrel leaves pickle.", rating: 4.9 },
  { id: 51, name: "Red Chilli Gongura Pickle (250g)", price: 185, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&q=80&w=600", description: "Fusion of spicy red chilli and tangy gongura.", rating: 4.8 },
  { id: 52, name: "Mint Pickle (250g)", price: 145, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1626509652376-6e6797973924?auto=format&fit=crop&q=80&w=600", description: "Refreshing mint leaves pickle.", rating: 4.4 },
  { id: 53, name: "Cucumber Pickle (250g)", price: 160, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600", description: "Dosakaya pickle, crunchy and spicy.", rating: 4.6 },
  { id: 54, name: "Boundary Pickle (250g)", price: 175, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600", description: "Special regional pickle.", rating: 4.5 },
  { id: 55, name: "Curry Leaves Pickle (250g)", price: 140, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1626509652376-6e6797973924?auto=format&fit=crop&q=80&w=600", description: "Healthy karivepaku pickle.", rating: 4.7 },
  { id: 56, name: "Lemon Pickle (250g)", price: 150, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1589135232629-e6f5cb09504c?auto=format&fit=crop&q=80&w=600", description: "Traditional lime pickle.", rating: 4.5 },
  { id: 57, name: "Carrot Pickle (250g)", price: 155, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600", description: "Fresh carrot pickle.", rating: 4.4 },
  { id: 58, name: "Allam (Ginger) Pickle (250g)", price: 165, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1621315271771-16c675e55957?auto=format&fit=crop&q=80&w=600", description: "Zesty ginger pickle.", rating: 4.6 },
  { id: 59, name: "Brinjal Pickle (250g)", price: 95, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600", description: "Spicy eggplant pickle.", rating: 4.3 },
  { id: 60, name: "Palli (Groundnut) Pickle (250g)", price: 100, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600", description: "Nutty groundnut chutney pickle.", rating: 4.5 },
  { id: 61, name: "Sesame Pickle (250g)", price: 150, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1626509652376-6e6797973924?auto=format&fit=crop&q=80&w=600", description: "Nuvvula pachadi.", rating: 4.4 },
  { id: 62, name: "Coconut Pickle (250g)", price: 115, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600", description: "Fresh coconut pickle.", rating: 4.5 },
  { id: 63, name: "Pepper Pickle (250g)", price: 100, category: "Pickles", subCategory: "Veg", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600", description: "Spicy pepper pickle.", rating: 4.3 },

  // Spice Powders
  { id: 64, name: "Sambar Powder", price: 500, category: "Spice Powders", subCategory: "Powders", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600", description: "Authentic homemade sambar powder.", rating: 4.9 },
  { id: 65, name: "Rasam Powder", price: 50, category: "Spice Powders", subCategory: "Powders", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600", description: "Aromatic rasam powder.", rating: 4.8 },
  { id: 66, name: "Andhra Spicy Curry Powder", price: 95, category: "Spice Powders", subCategory: "Powders", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600", description: "All-purpose spicy curry powder.", rating: 4.7 },
  { id: 67, name: "Curry Leaves Powder", price: 50, category: "Spice Powders", subCategory: "Powders", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600", description: "Healthy karivepaku podi.", rating: 4.8 },
];

// --- TOAST COMPONENT ---
const Toast = ({ message, type, isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <div className={`fixed bottom-24 md:bottom-10 left-1/2 transform -translate-x-1/2 z-[70] flex items-center gap-3 px-6 py-3 rounded-full shadow-2xl animate-fade-in-up transition-all ${
      type === 'success' ? 'bg-gray-900 text-white' : 'bg-red-500 text-white'
    }`}>
      {type === 'success' ? <CheckCircle className="w-5 h-5 text-green-400" /> : <AlertCircle className="w-5 h-5 text-white" />}
      <span className="font-bold text-sm">{message}</span>
    </div>
  );
};

// --- LENIS SCROLL COMPONENT ---
const LenisScroll = () => {
  useEffect(() => {
    // 1. Inject Script
    const script = document.createElement('script');
    script.src = "https://unpkg.com/lenis@1.0.45/dist/lenis.min.js"; 
    script.async = true;
    script.onload = () => {
      // 2. Initialize Lenis
      const lenis = new window.Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
      });

      // 3. RAF Loop
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
      
      // Expose to window for global access (like ScrollToTop)
      window.lenis = lenis;
    };
    
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
      if (window.lenis) {
        window.lenis.destroy();
        window.lenis = null;
      }
    };
  }, []);
  
  return null;
};

// --- WHATSAPP BUTTON COMPONENT ---
const WhatsAppButton = () => (
  <a
    href="https://wa.me/919876543210"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-2 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110 flex items-center justify-center group"
    aria-label="Chat on WhatsApp"
  >
    <div className="w-6 h-6 fill-current">
       <svg viewBox="0 0 24 24" className="w-full h-full fill-current" xmlns="http://www.w3.org/2000/svg">
         <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
       </svg>
    </div>
  </a>
);

// --- SCROLL TO TOP COMPONENT ---
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      const scrolled = document.documentElement.scrollTop;
      if (scrolled > 300) setVisible(true);
      else setVisible(false);
    };
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button 
      onClick={scrollToTop} 
      className={`fixed bottom-24 right-6 z-40 bg-white p-3 rounded-full shadow-lg border border-gray-100 text-gray-600 hover:text-green-600 transition-all transform duration-300 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
    >
      <ChevronUp className="w-6 h-6" />
    </button>
  );
};

// --- COMPONENTS ---

const Header = ({ view, setView, cart, setActiveCategory }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNav = (target) => {
    if (target === 'spices') {
      setView('menu');
      setActiveCategory('Spice Powders');
      window.location.hash = 'menu';
    } else if (target === 'pickles') {
      setView('menu');
      setActiveCategory('Pickles');
      window.location.hash = 'menu';
    } else {
      if (target === 'menu') setActiveCategory('All'); // Reset category if clicking menu
      // HASH ROUTING: Update the URL hash instead of just state
      window.location.hash = target;
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO */}
          <div className="flex items-center cursor-pointer gap-2" onClick={() => handleNav('home')}>
            <div className="bg-green-600 p-2 rounded-xl shadow-lg shadow-green-600/20">
               <Leaf className="h-6 w-6 text-white fill-current" />
            </div>
            <div className="flex flex-col">
               <span className="font-heading font-bold text-2xl tracking-tight text-gray-900 leading-none">
                 Healthy<span className="text-green-600">Kitchens</span>
               </span>
            </div>
          </div>
          
          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-1">
              {['home', 'menu', 'pickles', 'spices', 'catering'].map((item) => (
                <button 
                  key={item}
                  onClick={() => handleNav(item)} 
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${view === (item === 'spices' || item === 'pickles' ? 'menu' : item) && !( (item === 'spices' || item === 'pickles') && view === 'menu') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  {item}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
              <button onClick={() => handleNav('cart')} className="relative p-2 hover:bg-gray-50 rounded-full transition group" aria-label="Cart">
                <ShoppingBag className="h-6 w-6 text-gray-700 group-hover:text-green-600 transition-colors" />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center h-5 w-5 text-xs font-bold leading-none text-white bg-orange-500 rounded-full border-2 border-white">
                    {cart.reduce((a,b) => a + b.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </nav>

          {/* MOBILE TOGGLE */}
          <div className="flex md:hidden items-center gap-4">
            <button onClick={() => handleNav('cart')} className="relative p-2" aria-label="Cart">
               <ShoppingBag className="h-6 w-6 text-gray-700" />
               {cart.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center h-5 w-5 text-xs font-bold leading-none text-white bg-orange-500 rounded-full border-2 border-white">
                    {cart.reduce((a,b) => a + b.quantity, 0)}
                  </span>
               )}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-700" aria-label="Menu">
               {isMobileMenuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {isMobileMenuOpen && (
        <nav className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl py-4 animate-fade-in-up z-40">
           <div className="flex flex-col space-y-2 px-4">
              {['home', 'menu', 'pickles', 'spices', 'catering'].map((item) => (
                <button 
                  key={item}
                  onClick={() => handleNav(item)} 
                  className={`px-4 py-3 rounded-xl text-left font-bold text-lg capitalize ${view === (item === 'spices' || item === 'pickles' ? 'menu' : item) ? 'bg-green-50 text-green-700' : 'text-gray-600'}`}
                >
                  {item}
                </button>
              ))}
           </div>
        </nav>
      )}
    </header>
  );
};

const CartFloatingBar = ({ cart, cartTotal, setView }) => (
  <div 
    onClick={() => { window.location.hash = 'cart'; }}
    className="fixed bottom-0 left-0 w-full bg-green-600 text-white py-3 px-6 flex justify-between items-center z-[60] shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] cursor-pointer hover:bg-green-700 transition-colors md:hidden"
  >
    <div className="flex items-center gap-3">
       <span className="font-bold text-sm">{cart.reduce((a,b) => a + b.quantity, 0)} Items</span>
       <span className="text-green-300">|</span>
       <span className="font-bold text-base">₹{cartTotal}</span>
    </div>
    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
       View Cart <ShoppingBag className="w-4 h-4" />
    </div>
  </div>
);

const Hero = ({ setView }) => {
  // SEO for Home Page
  usePageSEO("Home", "Welcome to HealthyKitchens - Authentic, home-cooked meals delivered to your doorstep. No preservatives, just love.", "healthy food, home cooked, delivery");

  const [isLoaded, setIsLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState("https://i.postimg.cc/BQt3KzJz/Gemini-Generated-Image-brgav1brgav1brga.jpg");

  const handleImageError = () => {
    // Fallback image if the primary one fails
    setImgSrc("https://images.unsplash.com/photo-1505253716371-bab271c49626?auto=format&fit=crop&q=80&w=1200");
  };

  return (
    <div className="relative bg-green-50 overflow-hidden min-h-[85vh] flex items-center">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-green-100/50 rounded-bl-[100px] -z-0"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 -z-0 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 animate-fade-in-up">
             <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-green-100">
                <Home className="h-4 w-4 text-green-600" />
                <span className="text-green-800 text-xs font-bold uppercase tracking-wider">100% Home Cooked Food</span>
             </div>
             
             <h1 className="font-heading font-extrabold text-gray-900 flex flex-col items-start">
               {/* Adjusted line-height and margins to prevent overlap */}
               <span className="text-[7rem] md:text-[9rem] text-green-600 font-telugu leading-snug">
                 అమ్మ
               </span>
               <span className="text-4xl md:text-5xl font-bold text-gray-950 tracking-tight -mt-2 md:-mt-4 ml-2">
                 Chethi Vanta
               </span>
             </h1>
             
             <p className="text-lg text-gray-600 max-w-md leading-relaxed mt-6">
               It’s not just food; it’s an emotion. The comfort of home, the magic of her hands, and the secret ingredient called love. We bring you meals that feel like a warm hug from <strong>Amma</strong>.
             </p>

             <div className="flex flex-wrap gap-4 pt-2">
               <button onClick={() => { window.location.hash = 'menu'; }} className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow-xl shadow-green-600/20 transition-all transform hover:-translate-y-1">
                 Order Now
               </button>
               <button onClick={() => { window.location.hash = 'catering'; }} className="px-8 py-4 bg-white text-gray-800 border border-gray-200 hover:border-gray-300 rounded-xl font-bold transition-all">
                 Party Orders
               </button>
             </div>
          </div>

          <div className="relative group">
             <div className="absolute inset-0 bg-gradient-to-tr from-green-200 to-transparent rounded-[3rem] transform rotate-6 scale-95 z-0"></div>
             
             {/* Loading Skeleton */}
             {!isLoaded && (
               <div className="absolute inset-0 bg-green-100 rounded-[3rem] animate-pulse z-20"></div>
             )}

             <img 
               src={imgSrc}
               alt="Mother cooking healthy food"
               loading="eager"
               onLoad={() => setIsLoaded(true)} 
               onError={handleImageError}
               className={`relative z-10 w-full h-auto object-cover rounded-[3rem] shadow-2xl border-4 border-white transform transition-all duration-1000 ${isLoaded ? 'opacity-100 rotate-0 scale-100' : 'opacity-100 scale-100'}`}
             />
             
             <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white p-4 rounded-2xl shadow-lg z-20 animate-bounce-slow">
                <Heart className="w-6 h-6 fill-current mb-1" />
                <p className="font-bold text-xs">Made with Love</p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const CateringPage = () => {
  usePageSEO("Catering", "Book HealthyKitchens for your next event. We cater to birthdays, corporate events, and family gatherings with authentic homemade food.", "catering, party orders, events");

  const handleInquiry = () => {
    const message = "Hi, I'm interested in placing a bulk party order. Please connect with me!";
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="bg-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
           <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-6">
              <PartyPopper className="h-5 w-5 text-orange-600" />
              <span className="text-orange-800 text-sm font-bold uppercase">Celebrations & Gatherings</span>
           </div>
           <h1 className="text-4xl md:text-6xl font-heading font-bold text-gray-900 mb-6">Make Your Moments Delicious</h1>
           <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
             From small birthday parties to office potlucks, bring the warmth of home-cooked food to your special occasions.
           </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12">
         <img 
           src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=2000" 
           alt="Catering Spread" 
           className="w-full h-64 md:h-96 object-cover rounded-3xl shadow-2xl border-4 border-white"
         />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8 rounded-3xl bg-green-50 hover:shadow-lg transition">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-green-600">
                  <PartyPopper className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">Birthday Parties</h3>
               <p className="text-gray-600">Healthy, kid-friendly menus that everyone loves. No artificial colors, just pure taste.</p>
            </div>
            <div className="text-center p-8 rounded-3xl bg-orange-50 hover:shadow-lg transition">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-orange-600">
                  <Users className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">Family Gatherings</h3>
               <p className="text-gray-600">Authentic traditional recipes for your family get-togethers and small functions.</p>
            </div>
            <div className="text-center p-8 rounded-3xl bg-blue-50 hover:shadow-lg transition">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-blue-600">
                  <Calendar className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">Office Lunches</h3>
               <p className="text-gray-600">Wholesome, homestyle box meals for your team. Light on the stomach, high on energy.</p>
            </div>
         </div>

         <div className="mt-20 text-center bg-gray-900 text-white p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Ready to Plan Your Menu?</h2>
              <p className="text-gray-400 mb-8 max-w-xl mx-auto">Connect with us on WhatsApp to discuss your requirements, guest count, and custom menu options.</p>
              <button onClick={handleInquiry} className="px-10 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-green-600/50 flex items-center gap-2 mx-auto">
                 <MessageCircle className="w-6 h-6" /> Chat for Catering
              </button>
            </div>
         </div>
      </div>
    </div>
  );
};

const FeatureSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: ChefHat, title: "Mother's Recipe", desc: "Authentic family recipes passed down through generations." },
            { icon: Leaf, title: "100% Fresh", desc: "Hand-picked vegetables and cold-pressed oils." },
            { icon: CheckCircle, title: "No Preservatives", desc: "Zero artificial colors or MSG. Just pure food." }
          ].map((feature, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-3xl hover:bg-green-50 transition-colors duration-300 text-center group">
               <div className="w-16 h-16 bg-white text-green-600 flex items-center justify-center mb-6 rounded-2xl shadow-sm mx-auto group-hover:scale-110 transition">
                  <feature.icon className="w-8 h-8" />
               </div>
               <h3 className="text-lg font-heading font-bold text-gray-900 mb-2">{feature.title}</h3>
               <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
       </div>
    </div>
  </section>
);

const MenuPage = ({ menuItems, searchQuery, setSearchQuery, activeCategory, setActiveCategory, cart, addToCart, updateQuantity, showToast }) => {
  usePageSEO("Menu", "Browse our menu of healthy, home-cooked Indian dishes. From Idly to Biryani, everything is made fresh.", "menu, indian food list, healthy food delivery");

  const [isVegOnly, setIsVegOnly] = useState(false);

  const checkIsVeg = (name) => {
    const nonVegKeywords = ['Chicken', 'Egg', 'Prawns', 'Fish', 'Mutton'];
    return !nonVegKeywords.some(keyword => name.toLowerCase().includes(keyword.toLowerCase()));
  };

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory || (activeCategory === 'Pickles' && item.category === 'Pickles') || (activeCategory === 'Spice Powders' && item.category === 'Spice Powders') || item.subCategory === activeCategory;
    const matchesVeg = isVegOnly ? checkIsVeg(item.name) : true;

    return matchesSearch && matchesCategory && matchesVeg;
  });

  const categories = ['All', 'Breakfast', 'Lunch/Dinner', 'Pickles', 'Spice Powders'];

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="sticky top-20 z-40 bg-white border-b border-gray-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 py-2">
          {/* SEARCH & FILTERS ROW */}
          <div className="flex flex-col gap-3 py-1">
             {/* TOP ROW: Categories + Search */}
             <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
                <div className="flex gap-2 overflow-x-auto pb-1 w-full md:w-auto hide-scrollbar">
                  {categories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border whitespace-nowrap flex-shrink-0 ${
                        activeCategory === cat 
                        ? 'bg-green-600 text-white border-green-600' 
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                
                <div className="flex items-center gap-3 w-full md:w-auto">
                   <div className="relative w-full md:w-64 group">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3" />
                      <input 
                        type="text"
                        placeholder="Search dishes..."
                        className="w-full pl-8 pr-8 py-1.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-green-500 focus:ring-2 focus:ring-green-500/10 outline-none transition-all font-medium text-xs"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          <X className="h-3 w-3" />
                        </button>
                      )}
                   </div>

                   {/* VEG ONLY TOGGLE - Desktop & Mobile Friendly */}
                   <label className="flex items-center gap-2 cursor-pointer flex-shrink-0 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200 select-none">
                     <div className="relative">
                       <input type="checkbox" className="sr-only toggle-checkbox" checked={isVegOnly} onChange={() => setIsVegOnly(!isVegOnly)} />
                       <div className="w-8 h-4 bg-gray-300 rounded-full shadow-inner transition-colors duration-300 toggle-label"></div>
                       <div className={`absolute w-4 h-4 bg-white rounded-full shadow top-0 left-0 transition-transform duration-300 ${isVegOnly ? 'transform translate-x-4 bg-green-500' : ''}`}></div>
                     </div>
                     <span className={`text-xs font-bold ${isVegOnly ? 'text-green-600' : 'text-gray-500'}`}>Pure Veg</span>
                   </label>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="sr-only">Our Menu</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredItems.map((item) => {
            const inCart = cart.find(c => c.id === item.id);
            const isVeg = checkIsVeg(item.name); 

            return (
              <div key={item.id} className="flex bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 group">
                
                {/* Image */}
                <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden relative">
                   <img src={item.image} alt={item.name} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500" />
                   {item.isBestseller && (
                     <div className="absolute top-0 left-0 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-br-lg shadow-sm">
                       BESTSELLER
                     </div>
                   )}
                </div>

                {/* Content */}
                <div className="flex-1 pl-5 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h2 className="font-heading font-bold text-lg text-gray-900 leading-tight pr-2">{item.name}</h2>
                      {/* Veg/Non-Veg Indicator */}
                      <div className={`w-4 h-4 border p-0.5 flex-shrink-0 rounded-sm ${isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center mt-1`}>
                        <div className={`w-full h-full rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
                      </div>
                    </div>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed line-clamp-2 mt-1">{item.description}</p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                    
                    {inCart ? (
                      <div className="flex items-center bg-green-600 rounded-lg h-9 px-1 shadow-md shadow-green-200">
                        <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-full flex items-center justify-center text-white hover:bg-green-700 rounded transition"><Minus className="w-4 h-4" /></button>
                        <span className="font-bold text-white w-6 text-center text-sm">{inCart.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-full flex items-center justify-center text-white hover:bg-green-700 rounded transition"><Plus className="w-4 h-4" /></button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => addToCart(item)}
                        className="px-6 py-2 bg-white border border-gray-200 text-green-700 font-bold text-sm rounded-lg hover:bg-green-50 hover:border-green-200 transition-all shadow-sm"
                      >
                        ADD
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
        
        {filteredItems.length === 0 && (
           <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Search className="w-6 h-6 text-gray-400" />
              </div>
              <p className="text-gray-500 font-medium">No items found matching your filters.</p>
              <button onClick={() => { setSearchQuery(''); setIsVegOnly(false); setActiveCategory('All'); }} className="mt-4 text-green-600 font-bold hover:underline">Clear all filters</button>
           </div>
        )}
      </div>
    </div>
  );
};

const CartPage = ({ cart, updateQuantity, removeFromCart, setView, cartTotal, cartTax, finalTotal, discount, setDiscount, applyPromo }) => {
  usePageSEO("Cart", "Review your order at HealthyKitchens. Secure checkout and fast delivery for your favorite home-cooked meals.", "cart, checkout, food delivery");

  const [promoInput, setPromoInput] = useState('');

  const handleApplyPromo = () => {
    applyPromo(promoInput);
  };

  return (
  <div className="max-w-7xl mx-auto px-4 py-12 min-h-screen bg-white">
    <div className="flex flex-col lg:flex-row gap-12">
      
      {/* Left: Items */}
      <div className="lg:w-2/3">
        <div className="flex items-center mb-8">
           <button onClick={() => { window.location.hash = 'menu'; }} className="mr-4 p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition"><ArrowRight className="w-5 h-5 rotate-180 text-gray-600" /></button>
           <h1 className="text-3xl font-heading font-bold text-gray-900">Cart</h1>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
             <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <ShoppingBag className="w-8 h-8 text-gray-300" />
             </div>
             <h3 className="text-lg font-bold text-gray-900 mb-2">Your cart is empty</h3>
             <button onClick={() => { window.location.hash = 'menu'; }} className="mt-4 px-8 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition">Browse Menu</button>
          </div>
        ) : (
          <div className="space-y-4">
             {cart.map(item => (
               <div key={item.id} className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:shadow-md transition items-center">
                  <img src={item.image} className="w-20 h-20 object-cover rounded-xl" alt="" />
                  <div className="flex-1">
                     <h4 className="font-bold text-gray-900">{item.name}</h4>
                     <p className="text-xs text-gray-500 font-medium mt-1">₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-6">
                     <div className="flex items-center border border-gray-200 rounded-lg h-8">
                        <button onClick={() => updateQuantity(item.id, -1)} className="px-3 h-full hover:bg-gray-50 text-gray-600"><Minus className="w-3 h-3" /></button>
                        <span className="w-8 text-center text-sm font-bold text-gray-900">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="px-3 h-full hover:bg-gray-50 text-green-600"><Plus className="w-3 h-3" /></button>
                     </div>
                     <span className="font-bold text-gray-900 w-16 text-right">₹{item.price * item.quantity}</span>
                     <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition"><Trash2 className="w-4 h-4" /></button>
                  </div>
               </div>
             ))}
          </div>
        )}
      </div>

      {/* Right: Summary */}
      <div className="lg:w-1/3">
         <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 sticky top-24">
            <h3 className="font-heading text-xl font-bold mb-6 text-gray-900">Bill Summary</h3>
            
            {/* PROMO CODE SECTION */}
            <div className="mb-6 bg-white p-4 rounded-2xl border border-gray-200">
               <label className="text-xs font-bold uppercase text-gray-500 mb-2 block">Promo Code</label>
               <div className="flex gap-2">
                 <input 
                   type="text" 
                   className="flex-1 min-w-0 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-bold uppercase outline-none focus:border-green-500"
                   placeholder="HEALTHY20"
                   value={promoInput}
                   onChange={(e) => setPromoInput(e.target.value)}
                 />
                 <button 
                   onClick={handleApplyPromo}
                   className="px-4 py-2 bg-gray-900 text-white text-xs font-bold rounded-lg hover:bg-black transition whitespace-nowrap"
                 >
                   APPLY
                 </button>
               </div>
               {discount > 0 && (
                 <div className="mt-2 flex items-center text-green-600 text-xs font-bold">
                   <CheckCircle className="w-3 h-3 mr-1" /> Coupon Applied!
                 </div>
               )}
            </div>

            <div className="space-y-3 mb-6 text-sm font-medium text-gray-600">
              <div className="flex justify-between">
                 <span>Item Total</span>
                 <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between">
                 <span>Taxes (5%)</span>
                 <span>₹{cartTax.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                   <span>Discount (20%)</span>
                   <span>- ₹{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-green-600">
                 <span>Delivery Fee</span>
                 <span className="font-bold">FREE</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-2xl font-bold font-heading mb-8 pt-4 border-t border-gray-200 text-gray-900">
               <span>To Pay</span>
               <span>₹{finalTotal.toFixed(2)}</span>
            </div>

            <button onClick={() => { window.location.hash = 'checkout'; }} disabled={cart.length === 0} className="w-full py-4 bg-green-600 text-white font-bold rounded-xl text-sm hover:bg-green-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
               PROCEED TO CHECKOUT
            </button>
         </div>
      </div>

    </div>
  </div>
  );
};

const CheckoutPage = ({ setView, placeOrder, finalTotal, cart }) => {
  usePageSEO("Checkout", "Complete your order at HealthyKitchens. Provide delivery details and choose a payment method.", "checkout, payment, delivery");

  const [formData, setFormData] = useState({ 
    name: '', 
    phone: '', 
    address: '', 
    paymentMethod: 'UPI',
    instructions: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    placeOrder(formData);
  };

  // Reusable Input Component for User-Friendly Form
  const FormInput = ({ icon: Icon, ...props }) => (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <input 
        {...props}
        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none font-medium transition-all placeholder:text-gray-400"
      />
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 min-h-screen bg-white">
      <div className="bg-white p-8 shadow-2xl rounded-3xl border border-gray-100">
         <div className="mb-8 flex items-center gap-4">
            <button onClick={() => { window.location.hash = 'cart'; }} className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition group">
              <ArrowRight className="w-5 h-5 rotate-180 text-gray-600 group-hover:text-gray-900" />
            </button>
            <h1 className="text-2xl font-heading font-bold text-gray-900">Delivery Details</h1>
         </div>

         <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-gray-500 ml-1">Name</label>
                  <FormInput 
                    icon={User}
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                    placeholder="Full Name" 
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-gray-500 ml-1">Phone</label>
                  <FormInput 
                    icon={Phone}
                    required 
                    type="tel" 
                    value={formData.phone} 
                    onChange={e => setFormData({...formData, phone: e.target.value})} 
                    placeholder="Mobile Number" 
                  />
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-xs font-bold uppercase text-gray-500 ml-1">Delivery Address</label>
               <div className="relative group">
                 <div className="absolute left-4 top-4 text-gray-400 group-focus-within:text-green-600 transition-colors">
                   <MapPin className="w-5 h-5" />
                 </div>
                 <textarea 
                   required 
                   rows="3" 
                   className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none font-medium resize-none transition-all placeholder:text-gray-400"
                   value={formData.address} 
                   onChange={e => setFormData({...formData, address: e.target.value})} 
                   placeholder="Flat No, Street, Landmark, City"
                 ></textarea>
               </div>
            </div>
            
            <div className="space-y-2">
               <label className="text-xs font-bold uppercase text-gray-500 ml-1">Cooking Instructions (Optional)</label>
               <FormInput 
                 icon={Info}
                 value={formData.instructions} 
                 onChange={e => setFormData({...formData, instructions: e.target.value})} 
                 placeholder="Less spicy, extra gravy, etc." 
               />
            </div>

            <div className="space-y-3 pt-4">
              <label className="text-xs font-bold uppercase text-gray-500 ml-1">Payment Method</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['UPI', 'Cash on Delivery', 'Card'].map(method => (
                  <label key={method} className={`relative p-4 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === method ? 'border-green-600 bg-green-50 text-green-800 shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <input type="radio" name="payment" value={method} checked={formData.paymentMethod === method} onChange={() => setFormData({...formData, paymentMethod: method})} className="absolute opacity-0" />
                    <div className="flex items-center justify-center gap-2 font-bold">
                       {method === 'UPI' && <SmartphoneIcon />}
                       {method === 'Cash on Delivery' && <Truck className="w-4 h-4" />}
                       {method === 'Card' && <CreditCard className="w-4 h-4" />}
                       {method}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="w-full py-5 bg-green-600 text-white font-bold rounded-xl text-lg hover:bg-green-700 hover:shadow-green-600/30 transition-all shadow-lg mt-6 flex justify-between px-8 items-center group">
              <span className="group-hover:translate-x-1 transition-transform">Place Order</span>
              <span>₹{finalTotal.toFixed(2)}</span>
            </button>
         </form>
      </div>
    </div>
  );
};

const SmartphoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
);

const OrderSuccessPage = ({ setView }) => {
  usePageSEO("Order Placed", "Thank you for your order! Your healthy meal is being prepared.", "success, order placed");
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
         <CheckCircle className="w-12 h-12 text-green-600" />
      </div>
      <h1 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
      <p className="text-gray-600 max-w-md mb-8">
        Thank you for choosing HealthyKitchens. Your mother-approved meal is being prepared with love and will reach you shortly.
      </p>
      
      <div className="bg-gray-50 p-6 rounded-2xl max-w-sm w-full mb-8 border border-gray-100">
         <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-500">Order ID</span>
            <span className="font-bold text-gray-900">#HK{Math.floor(1000 + Math.random() * 9000)}</span>
         </div>
         <div className="flex justify-between text-sm">
            <span className="text-gray-500">Estimated Time</span>
            <span className="font-bold text-green-600">35-45 mins</span>
         </div>
      </div>

      <button onClick={() => { window.location.hash = 'home'; }} className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition shadow-lg">
        Back to Home
      </button>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
           <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Leaf className="text-green-500" />
                <span className="text-xl font-bold font-heading">HealthyKitchens</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Bringing the nostalgia of home-cooked meals to your doorstep. Pure ingredients, authentic taste, no compromise.
              </p>
           </div>
           
           <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                 <li className="hover:text-green-400 cursor-pointer transition">About Us</li>
                 <li className="hover:text-green-400 cursor-pointer transition">Our Menu</li>
                 <li className="hover:text-green-400 cursor-pointer transition">Catering</li>
                 <li className="hover:text-green-400 cursor-pointer transition">Contact</li>
              </ul>
           </div>

           <div>
              <h4 className="font-bold text-lg mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                 <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +91 98765 43210</li>
                 <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Hyderabad, Telangana</li>
                 <li className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> support@healthykitchens.com</li>
              </ul>
           </div>

           <div>
              <h4 className="font-bold text-lg mb-4">Follow Us</h4>
              <div className="flex gap-4">
                 <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition"><Instagram className="w-5 h-5" /></a>
                 <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition"><Facebook className="w-5 h-5" /></a>
                 <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sky-500 transition"><Twitter className="w-5 h-5" /></a>
              </div>
           </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
           © 2024 Healthy Kitchens. All rights reserved. Made with Love.
        </div>
     </div>
  </footer>
);

// --- MAIN APP COMPONENT ---

const App = () => {
  const [view, setView] = useState('home');
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [discount, setDiscount] = useState(0);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  // --- HASH ROUTING LOGIC ---
  
  // Sync View -> Hash
  useEffect(() => {
    // When 'view' changes (e.g. initial load), make sure hash matches if empty
    // But primarily, we let the hash drive the view.
    // This effect handles the case where view is set programmatically without hash
    const currentHash = window.location.hash.slice(1);
    if (view !== 'home' && currentHash !== view) {
       window.location.hash = view;
    }
  }, [view]);

  // Sync Hash -> View (Handle Back Button & Initial Load)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1); // remove '#'
      if (hash) {
        setView(hash);
      } else {
        setView('home');
      }
    };

    // Initial check on load
    handleHashChange();

    // Listen for changes (user clicks back button or manual URL change)
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast({ ...toast, visible: false }), 3000);
  };

  // Cart Logic
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`Added ${item.name} to cart!`);
  };

  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
    showToast('Item removed', 'error');
  };

  const updateQuantity = (itemId, change) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === itemId) {
          const newQuantity = item.quantity + change;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      });
    });
  };

  const applyPromo = (code) => {
    if (code.toUpperCase() === 'HEALTHY20') {
      setDiscount(0.20); // 20%
      showToast('Coupon Applied Successfully!', 'success');
    } else {
      setDiscount(0);
      showToast('Invalid Promo Code', 'error');
    }
  };

  const placeOrder = (details) => {
    // Simulate API call
    console.log("Order Placed:", { details, cart, total: finalTotal });
    setTimeout(() => {
      setCart([]);
      setDiscount(0);
      // Navigate to success page via hash
      window.location.hash = 'success';
    }, 1500);
  };

  // Calculations
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartTax = cartTotal * 0.05;
  const discountAmount = cartTotal * discount;
  const finalTotal = cartTotal + cartTax - discountAmount;

  // Scroll to top on view change OR category change
  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [view, activeCategory]);

  return (
    <div className="font-sans text-gray-900 bg-white">
      <GlobalStyles />
      <SchemaMarkup />
      <LenisScroll />
      
      {/* Toast Notification */}
      <Toast 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.visible} 
        onClose={() => setToast({ ...toast, visible: false })} 
      />

      {view !== 'success' && <Header view={view} setView={setView} cart={cart} setActiveCategory={setActiveCategory} />}
      
      <main>
        {view === 'home' && (
          <>
            <Hero setView={setView} />
            <FeatureSection />
          </>
        )}
        
        {view === 'menu' && (
          <MenuPage 
            menuItems={INITIAL_MENU}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            cart={cart}
            addToCart={addToCart}
            updateQuantity={updateQuantity}
            showToast={showToast}
          />
        )}
        
        {view === 'catering' && <CateringPage />}
        
        {view === 'cart' && (
          <CartPage 
            cart={cart}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
            setView={setView}
            cartTotal={cartTotal}
            cartTax={cartTax}
            discount={discountAmount}
            finalTotal={finalTotal}
            setDiscount={setDiscount}
            applyPromo={applyPromo}
          />
        )}

        {view === 'checkout' && (
          <CheckoutPage 
            setView={setView}
            placeOrder={placeOrder}
            finalTotal={finalTotal}
            cart={cart}
          />
        )}

        {view === 'success' && <OrderSuccessPage setView={setView} />}
      </main>

      {/* Floating Cart Bar (Only show on Menu/Home if cart has items) */}
      {(view === 'menu' || view === 'home') && cart.length > 0 && (
        <CartFloatingBar cart={cart} cartTotal={cartTotal} setView={setView} />
      )}

      {/* Scroll To Top Button */}
      <ScrollToTop />
      <WhatsAppButton />

      {view !== 'success' && <Footer />}
    </div>
  );
};

export default App;