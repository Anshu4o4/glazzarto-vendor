import React from 'react';
import { Search, Filter, ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- IMPORT LOCAL IMAGES ---
import img1 from '../assets/FrostedGlassVase.jpg';
import img2 from '../assets/AmberWhiskeySet.jpg'; 
import img3 from '../assets/GeometricTerrarium.jpg';
import img4 from '../assets/MuranoStyleLamp.jpg';
import img5 from '../assets/RecycledGreenCarafe.jpg';
import img6 from '../assets/StainedGlassPanel.jpg';

const PublicProductsPage = () => {
  const navigate = useNavigate();
  
  const products = [
    { id: 1, name: "Frosted Glass Vase", price: 1245, img: img1 },
    { id: 2, name: "Amber Whiskey Set", price: 2800, img: img2 },
    { id: 3, name: "Geometric Terrarium", price: 850, img: img3 },
    { id: 4, name: "Murano Style Lamp", price: 3400, img: img4 },
    { id: 5, name: "Recycled Green Carafe", price: 1100, img: img5 },
    { id: 6, name: "Stained Glass Panel", price: 5600, img: img6 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-teal-900 text-white py-12 px-8 text-center">
         <h1 className="text-4xl font-serif font-bold mb-4">Curated Glass Collection</h1>
         <p className="text-teal-200">Hand-blown, kiln-fired, and precision-cut masterpieces.</p>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
         {/* Controls */}
         <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <div className="relative w-full md:w-96">
               <Search className="absolute left-3 top-3 text-gray-400" size={20} />
               <input className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Search for vases, lamps..." />
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 font-medium">
               <Filter size={18} /> Filters
            </button>
         </div>

         {/* Product Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map(p => (
               <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-xl transition cursor-pointer group">
                  <div className="h-64 overflow-hidden rounded-xl mb-4 relative">
                     <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                     <button className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-teal-900 hover:text-white transition">
                        <ShoppingCart size={18} />
                     </button>
                  </div>
                  <div className="flex justify-between items-start">
                     <div>
                        <h3 className="font-bold text-gray-900 text-lg mb-1">{p.name}</h3>
                        <div className="flex text-yellow-400 gap-0.5 text-xs">
                           <Star size={12} fill="currentColor" />
                           <Star size={12} fill="currentColor" />
                           <Star size={12} fill="currentColor" />
                           <Star size={12} fill="currentColor" />
                           <Star size={12} fill="currentColor" />
                        </div>
                     </div>
                     <span className="font-serif font-bold text-xl text-teal-800">₹{p.price}</span>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default PublicProductsPage;