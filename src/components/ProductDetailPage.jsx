import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Truck, RotateCcw, ShieldCheck, Minus, Plus, ShoppingCart, ChevronDown, Check, Droplets, ArrowLeft } from 'lucide-react';

const ProductDetailPage = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('material');

  // COMPLETE DATABASE (Matches PublicProductsPage IDs)
  const productsDB = [
    { 
      id: 1, 
      name: "Frosted Glass Vase", 
      price: 1245, 
      img: "https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=1200", 
      desc: "A stunning frosted finish that diffuses light beautifully, perfect for soft floral arrangements." 
    },
    { 
      id: 2, 
      name: "Amber Whiskey Set", 
      price: 2800, 
      img: "https://images.pexels.com/photos/602750/pexels-photo-602750.jpeg?auto=compress&cs=tinysrgb&w=1200", 
      desc: "Premium amber glass designed for the finest spirits. Includes a heavy-bottomed decanter and two glasses." 
    },
    { 
      id: 3, 
      name: "Geometric Terrarium", 
      price: 850, 
      img: "https://images.pexels.com/photos/4503269/pexels-photo-4503269.jpeg?auto=compress&cs=tinysrgb&w=1200", 
      desc: "Modern geometric design with copper edging, perfect for succulents and air plants." 
    },
    { 
      id: 4, 
      name: "Murano Style Lamp", 
      price: 3400, 
      img: "https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=1200", 
      desc: "Hand-blown Murano style glass lamp that adds a touch of Italian luxury to your bedside." 
    },
    { 
      id: 5, 
      name: "Recycled Green Carafe", 
      price: 1100, 
      img: "https://images.pexels.com/photos/5935183/pexels-photo-5935183.jpeg?auto=compress&cs=tinysrgb&w=1200", 
      desc: "Eco-friendly recycled glass carafe with a rustic green tint. Perfect for water or wine." 
    },
    { 
      id: 6, 
      name: "Stained Glass Panel", 
      price: 5600, 
      img: "https://images.pexels.com/photos/2062369/pexels-photo-2062369.jpeg?auto=compress&cs=tinysrgb&w=1200", 
      desc: "Vibrant stained glass panel depicting abstract patterns. Hand-cut and soldered by master artisans." 
    }
  ];

  // Find the specific product by ID
  const product = productsDB.find(p => p.id === parseInt(id)) || productsDB[0];

  return (
    <div className="bg-white min-h-screen pb-20 font-sans">
      
      {/* Navbar */}
      <nav className="border-b border-gray-100 py-4 px-8 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md z-50">
        <div className="flex items-center gap-4">
             <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition"><ArrowLeft size={20}/></button>
             <div className="text-2xl font-bold text-[#317B78] font-sans">Glazzarto</div>
        </div>
        <div className="text-sm text-gray-500 hidden md:block">Shop / Glass / <span className="text-[#317B78] font-semibold">{product.name}</span></div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-12">
        
        {/* --- PRODUCT HERO --- */}
        <div className="grid md:grid-cols-2 gap-16 mb-24">
          
          {/* Left: Product Image */}
          <div>
            <div className="aspect-square rounded-3xl mb-4 relative overflow-hidden shadow-2xl shadow-gray-200 border border-gray-100 group">
               <img 
                 src={product.img} 
                 alt={product.name}
                 className="w-full h-full object-cover group-hover:scale-105 transition duration-1000" 
                 style={{ display: 'block' }}
               />
               <div className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-xs font-bold text-[#317B78] shadow-sm uppercase tracking-wide">
                 In Stock
               </div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-4">
               <span className="bg-orange-50 text-orange-600 border border-orange-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-sans">Best Seller</span>
            </div>
            <h1 className="text-5xl font-bold text-[#111827] mb-4 font-sans">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-8">
              <div className="flex text-yellow-400">
                {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <span className="text-gray-400 text-sm font-medium underline cursor-pointer hover:text-[#317B78] font-sans">128 Reviews</span>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-10 font-light font-sans">
              {product.desc} Crafted from premium materials and fired at ultra-high temperatures. Elevate your space with timeless elegance designed for everyday use.
            </p>

            <div className="flex items-end gap-4 mb-10 border-b border-gray-100 pb-8">
              <span className="text-5xl font-bold text-[#317B78] font-sans">₹{product.price}</span>
              <span className="text-xl text-gray-400 line-through mb-2 font-medium font-sans">₹{product.price + 500}</span>
              <span className="text-emerald-600 text-sm font-bold bg-emerald-50 px-2 py-1 rounded mb-2 font-sans">Save ₹500</span>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-10">
              <div className="flex items-center border border-gray-300 rounded-xl h-14">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-5 h-full hover:bg-gray-50 text-gray-600 rounded-l-xl transition"><Minus size={20} /></button>
                <span className="px-4 font-bold text-gray-800 w-12 text-center font-sans">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-5 h-full hover:bg-gray-50 text-gray-600 rounded-r-xl transition"><Plus size={20} /></button>
              </div>
              <button className="flex-1 bg-[#317B78] text-white font-bold text-lg rounded-xl flex items-center justify-center gap-3 hover:bg-[#25605d] transition shadow-xl shadow-[#317B78]/20 transform active:scale-95 font-sans">
                <ShoppingCart size={22} /> Add to Cart
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <Truck size={24} className="text-[#317B78] mb-2" />
                <span className="text-xs font-bold text-gray-600 uppercase font-sans">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <RotateCcw size={24} className="text-[#317B78] mb-2" />
                <span className="text-xs font-bold text-gray-600 uppercase font-sans">30 Day Returns</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <ShieldCheck size={24} className="text-[#317B78] mb-2" />
                <span className="text-xs font-bold text-gray-600 uppercase font-sans">2 Year Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- DETAILS SECTION --- */}
        <div className="mb-24">
          <div className="bg-[#317B78] rounded-3xl p-8 md:p-16 text-white shadow-2xl overflow-hidden relative">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2DD4BF]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
             
             <div className="grid md:grid-cols-2 gap-16 relative z-10 items-center">
                <div className="rounded-3xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 h-[400px] flex items-center justify-center shadow-inner">
                   {activeTab === 'material' && <div className="text-center animate-in fade-in zoom-in duration-500"><Droplets size={64} className="mx-auto mb-6 text-[#2DD4BF] opacity-90"/><h3 className="text-2xl font-bold font-sans">High Grade Silica</h3></div>}
                   {activeTab === 'finish' && <div className="text-center animate-in fade-in zoom-in duration-500"><Star size={64} className="mx-auto mb-6 text-[#2DD4BF] opacity-90"/><h3 className="text-2xl font-bold font-sans">Premium Polish</h3></div>}
                   {activeTab === 'usability' && <div className="text-center animate-in fade-in zoom-in duration-500"><Check size={64} className="mx-auto mb-6 text-[#2DD4BF] opacity-90"/><h3 className="text-2xl font-bold font-sans">Daily Durability</h3></div>}
                </div>

                <div className="space-y-4">
                   <h2 className="text-3xl md:text-4xl font-bold mb-8 font-sans">Designed & Crafted For Perfection</h2>
                   {['material', 'finish', 'usability'].map((tab) => (
                      <div key={tab} onClick={() => setActiveTab(tab)}
                        className={`cursor-pointer rounded-2xl transition-all duration-300 overflow-hidden border ${activeTab === tab ? 'bg-white text-[#317B78] border-white' : 'bg-transparent border-white/20 text-white hover:bg-white/5'}`}
                      >
                         <div className="p-6 flex justify-between items-center">
                            <span className="font-bold text-lg capitalize tracking-wide font-sans">
                               {tab === 'material' ? 'Material & Quality' : tab === 'finish' ? 'Finish & Look' : 'Daily Usability'}
                            </span>
                            <ChevronDown className={`transition-transform duration-300 ${activeTab === tab ? 'rotate-180' : ''}`} />
                         </div>
                         
                         <div className={`px-6 pb-6 text-sm leading-relaxed opacity-90 font-sans ${activeTab === tab ? 'block' : 'hidden'}`}>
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