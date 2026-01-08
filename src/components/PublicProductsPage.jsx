import React from 'react';
import { Search, Filter, ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PublicProductsPage = () => {
  const navigate = useNavigate();
  
  // FIXED IMAGES: Removed the "woman cleaning" and "yellow jumpsuit"
  const products = [
    { id: 1, name: "Frosted Glass Vase", price: 1245, img: "https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 2, name: "Amber Whiskey Set", price: 2800, img: "https://images.pexels.com/photos/602750/pexels-photo-602750.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 3, name: "Geometric Terrarium", price: 850, img: "https://images.pexels.com/photos/4503269/pexels-photo-4503269.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 4, name: "Murano Style Lamp", price: 3400, img: "https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 5, name: "Recycled Green Carafe", price: 1100, img: "https://images.pexels.com/photos/5935183/pexels-photo-5935183.jpeg?auto=compress&cs=tinysrgb&w=800" }, // Fixed Image
    { id: 6, name: "Stained Glass Panel", price: 5600, img: "https://images.pexels.com/photos/2062369/pexels-photo-2062369.jpeg?auto=compress&cs=tinysrgb&w=800" }, // Fixed Image
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <div className="bg-[#317B78] text-white py-16 px-8 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
         <h1 className="text-4xl md:text-5xl font-bold mb-4">Curated Glass Collection</h1>
         <p className="text-[#CCFBF1] text-lg max-w-2xl mx-auto font-light">Hand-blown, kiln-fired, and precision-cut masterpieces from India's top artisans.</p>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
         <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <div className="relative w-full md:w-96">
               <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
               <input className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#317B78] shadow-sm font-sans" placeholder="Search for vases, lamps..." />
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 font-medium shadow-sm transition font-sans text-gray-700">
               <Filter size={18} /> Filters
            </button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map(p => (
               <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                  <div className="h-72 overflow-hidden rounded-2xl mb-5 relative bg-gray-100">
                     <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" style={{ display: 'block' }} />
                     <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-[#317B78] hover:text-white transition transform hover:scale-110">
                        <ShoppingCart size={20} />
                     </button>
                  </div>
                  <div className="px-2 pb-2">
                     <div className="flex justify-between items-start mb-2">
                        <div>
                           <h3 className="font-bold text-[#111827] text-lg leading-tight group-hover:text-[#317B78] transition font-sans">{p.name}</h3>
                           <div className="flex text-yellow-400 gap-0.5 text-xs mt-1">
                              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                           </div>
                        </div>
                        <span className="font-bold text-xl text-[#317B78] font-sans">₹{p.price}</span>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default PublicProductsPage;