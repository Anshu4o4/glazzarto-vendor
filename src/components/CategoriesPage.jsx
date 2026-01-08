import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Layers, Maximize, Sun, Grid, Smartphone } from 'lucide-react';

const CategoriesPage = () => {
  const categories = [
    { id: 1, title: "Toughened Glass", desc: "High strength safety glass for heavy duty use.", count: "120+", color: "bg-blue-50 border-blue-100", icon: <Box size={32}/> },
    { id: 2, title: "Laminated Glass", desc: "Soundproof and secure double-layer glass.", count: "85+", color: "bg-[#F0FDFA] border-[#CCFBF1]", icon: <Layers size={32}/> }, 
    { id: 3, title: "Frosted & Etched", desc: "Privacy glass with decorative patterns.", count: "200+", color: "bg-purple-50 border-purple-100", icon: <Maximize size={32}/> },
    { id: 4, title: "Reflective Glass", desc: "Heat reflective glass for exterior facades.", count: "60+", color: "bg-gray-50 border-gray-200", icon: <Sun size={32}/> },
    { id: 5, title: "Tinted Glass", desc: "Colored glass for aesthetics and UV protection.", count: "90+", color: "bg-orange-50 border-orange-100", icon: <Grid size={32}/> },
    { id: 6, title: "Smart Glass", desc: "Switchable privacy glass technology.", count: "45+", color: "bg-emerald-50 border-emerald-100", icon: <Smartphone size={32}/> },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-20">
          <span className="text-[#0F5B55] text-xs font-bold uppercase tracking-widest bg-[#F0FDFA] px-4 py-1.5 rounded-full inline-block mb-4 font-sans">Our Collection</span>
          {/* Font Changed to Sans */}
          <h1 className="text-5xl font-bold text-[#111827] mb-6 font-sans">Browse by Category</h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-light font-sans">Explore our extensive range of architectural and decorative glass solutions designed for modern spaces.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link to="/shop" key={cat.id} className="group block">
              <div className={`h-80 rounded-3xl p-10 flex flex-col justify-between transition-all duration-500 transform hover:-translate-y-2 border ${cat.color} hover:shadow-2xl`}>
                <div>
                    <div className="mb-6 text-[#0F5B55]">{cat.icon}</div>
                    {/* Font Changed to Sans */}
                    <h3 className="text-3xl font-bold text-gray-900 mb-3 font-sans">{cat.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed font-medium font-sans">{cat.desc}</p>
                </div>
                <div className="flex justify-between items-end border-t border-black/5 pt-6">
                    <div>
                       <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1 font-sans">Available Items</span>
                       <span className="text-xl font-bold text-[#0F5B55] font-sans">{cat.count}</span>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-[#0F5B55] group-hover:text-white transition-colors duration-300">
                        <ArrowRight size={20} />
                    </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;  