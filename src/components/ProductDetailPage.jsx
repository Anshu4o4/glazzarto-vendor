import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Truck, RotateCcw, ShieldCheck, Minus, Plus, ShoppingCart, ChevronDown, Check, Droplets, ArrowLeft } from 'lucide-react';

// --- IMPORT LOCAL IMAGES ---
import img1 from '../assets/FrostedGlassVase.jpg';
import img2 from '../assets/AmberWhiskeySet.jpg'; 
import img3 from '../assets/GeometricTerrarium.jpg';
import img4 from '../assets/MuranoStyleLamp.jpg';
import img5 from '../assets/RecycledGreenCarafe.jpg';
import img6 from '../assets/StainedGlassPanel.jpg';

const ProductDetailPage = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('material');

  
  const productsDB = [
    { 
      id: 1, 
      name: "Frosted Glass Vase", 
      price: 1245, 
      img: img1, 
      desc: "A stunning frosted finish that diffuses light beautifully, perfect for soft floral arrangements." 
    },
    { 
      id: 2, 
      name: "Amber Whiskey Set", 
      price: 2800, 
      img: img2, 
      desc: "Premium amber glass designed for the finest spirits. Includes a heavy-bottomed decanter and two glasses." 
    },
    { 
      id: 3, 
      name: "Geometric Terrarium", 
      price: 850, 
      img: img3, 
      desc: "Modern geometric design with copper edging, perfect for succulents and air plants." 
    },
    { 
      id: 4, 
      name: "Murano Style Lamp", 
      price: 3400, 
      img: img4, 
      desc: "Hand-blown glass lamp featuring unique colorful patterns inspired by Italian craftsmanship." 
    },
    { 
      id: 5, 
      name: "Recycled Green Carafe", 
      price: 1100, 
      img: img5, 
      desc: "Eco-friendly recycled glass with a vintage green tint, ideal for serving water or wine." 
    },
    { 
      id: 6, 
      name: "Stained Glass Panel", 
      price: 5600, 
      img: img6, 
      desc: "Intricate stained glass art piece that casts vibrant colors when sunlight hits it." 
    },
  ];

  // Find the product that matches the ID from URL
  const product = productsDB.find(p => p.id === parseInt(id)) || productsDB[0];

  return (
    <div className="bg-white min-h-screen pb-20 font-sans">
      
      {/* Navbar */}
      <nav className="border-b border-gray-100 py-4 px-8 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur z-50">
        <div className="flex items-center gap-4">
             <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full text-gray-600"><ArrowLeft size={20}/></button>
             <div className="text-xl font-bold text-teal-900 font-serif">Glazzarto</div>
        </div>
        <div className="text-sm text-gray-500 hidden md:block">Shop / Glass / <span className="text-teal-700 font-medium">{product.name}</span></div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-12">
        
        {/* --- HERO SECTION --- */}
        <div className="grid md:grid-cols-2 gap-16 mb-24">
          
          {/* Left: Product Image */}
          <div>
            <div className="aspect-square rounded-3xl mb-4 relative overflow-hidden shadow-lg border border-gray-100 group">
               <img 
                 src={product.img} 
                 alt={product.name}
                 className="w-full h-full object-cover group-hover:scale-105 transition duration-700" 
               />
               <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-teal-800 shadow-sm">
                 In Stock
               </div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-2">
               <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Best Seller</span>
            </div>
            <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex text-yellow-400">
                {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <span className="text-gray-500 text-sm underline cursor-pointer">128 Reviews</span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              {product.desc} Crafted from premium materials and fired at ultra-high temperatures. Elevate your space with timeless elegance designed for everyday use.
            </p>

            <div className="flex items-end gap-4 mb-8">
              <span className="text-4xl font-bold text-teal-900">₹{product.price}</span>
              <span className="text-xl text-gray-400 line-through mb-1">₹{product.price + 500}</span>
              <span className="text-emerald-600 font-bold mb-1">Save ₹500</span>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border border-gray-300 rounded-xl">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 hover:bg-gray-50 text-gray-600"><Minus size={18} /></button>
                <span className="px-4 font-bold text-gray-800">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 hover:bg-gray-50 text-gray-600"><Plus size={18} /></button>
              </div>
              <button className="flex-1 bg-teal-900 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-teal-800 transition shadow-lg shadow-teal-900/20">
                <ShoppingCart size={20} /> Add to Cart
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center p-3 bg-gray-50 rounded-xl border border-gray-100">
                <Truck size={20} className="text-teal-600 mb-2" />
                <span className="text-xs font-bold text-gray-600">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-gray-50 rounded-xl border border-gray-100">
                <RotateCcw size={20} className="text-teal-600 mb-2" />
                <span className="text-xs font-bold text-gray-600">30 Day Returns</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-gray-50 rounded-xl border border-gray-100">
                <ShieldCheck size={20} className="text-teal-600 mb-2" />
                <span className="text-xs font-bold text-gray-600">2 Year Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- DESIGNED & CRAFTED FOR (Accordion) --- */}
        <div className="mb-24">
          <div className="bg-gradient-to-br from-teal-900 to-teal-800 rounded-3xl p-8 md:p-12 text-white shadow-2xl overflow-hidden relative">
             <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
             
             <div className="grid md:grid-cols-2 gap-12 relative z-10">
                <div className="rounded-2xl overflow-hidden bg-white/10 backdrop-blur border border-white/20 h-full min-h-[300px] flex items-center justify-center">
                   {activeTab === 'material' && <div className="text-center"><Droplets size={48} className="mx-auto mb-4 opacity-80"/>High Grade Silica</div>}
                   {activeTab === 'finish' && <div className="text-center"><Star size={48} className="mx-auto mb-4 opacity-80"/>Premium Polish</div>}
                   {activeTab === 'usability' && <div className="text-center"><Check size={48} className="mx-auto mb-4 opacity-80"/>Daily Durability</div>}
                </div>

                <div className="space-y-4">
                   <h2 className="text-3xl font-serif font-bold mb-6">Designed & Crafted For</h2>
                   {['material', 'finish', 'usability'].map((tab) => (
                      <div key={tab} onClick={() => setActiveTab(tab)}
                        className={`cursor-pointer rounded-xl transition-all duration-300 overflow-hidden ${activeTab === tab ? 'bg-white text-teal-900' : 'bg-white/10 text-white hover:bg-white/20'}`}
                      >
                         <div className="p-5 flex justify-between items-center">
                            <span className="font-bold text-lg capitalize">
                               {tab === 'material' ? 'Material & Quality' : tab === 'finish' ? 'Finish & Look' : 'Daily Usability'}
                            </span>
                            <ChevronDown className={`transition-transform duration-300 ${activeTab === tab ? 'rotate-180' : ''}`} />
                         </div>
                         
                         <div className={`px-6 pb-6 text-sm leading-relaxed ${activeTab === tab ? 'block' : 'hidden'}`}>
                            {tab === 'material' && "Made from high-grade tempered glass for exceptional durability and crystal clarity. Each piece undergoes rigorous stress testing."}
                            {tab === 'finish' && "Smooth edges with precision polishing. The balanced thickness provides a premium feel that catches light beautifully."}
                            {tab === 'usability' && "Dishwasher safe and resistant to thermal shock. Designed for the modern home, fitting perfectly in standard cabinets."}
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetailPage;