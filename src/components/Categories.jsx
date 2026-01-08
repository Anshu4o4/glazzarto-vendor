import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Layers, Maximize, Sun, Grid, Smartphone } from 'lucide-react';

const CategoriesPage = () => {
  const categories = [
    { 
      id: 1, 
      title: "Toughened Glass", 
      desc: "High strength safety glass for heavy duty use.", 
      count: "120+ Products", 
      icon: <Box size={32} />,
      color: "border-blue-100 bg-blue-50/50 text-blue-700" 
    },
    { 
      id: 2, 
      title: "Laminated Glass", 
      desc: "Soundproof and secure double-layer glass.", 
      count: "85+ Products", 
      icon: <Layers size={32} />,
      color: "border-teal-100 bg-teal-50/50 text-teal-700" 
    },
    { 
      id: 3, 
      title: "Frosted & Etched", 
      desc: "Privacy glass with decorative patterns.", 
      count: "200+ Products", 
      icon: <Maximize size={32} />,
      color: "border-gray-200 bg-gray-50/50 text-gray-700" 
    },
    { 
      id: 4, 
      title: "Reflective Glass", 
      desc: "Heat reflective glass for exterior facades.", 
      count: "60+ Products", 
      icon: <Sun size={32} />,
      color: "border-orange-100 bg-orange-50/50 text-orange-700" 
    },
    { 
      id: 5, 
      title: "Tinted Glass", 
      desc: "Colored glass for aesthetics and UV protection.", 
      count: "90+ Products", 
      icon: <Grid size={32} />,
      color: "border-purple-100 bg-purple-50/50 text-purple-700" 
    },
    { 
      id: 6, 
      title: "Smart Glass", 
      desc: "Switchable privacy glass technology.", 
      count: "45+ Products", 
      icon: <Smartphone size={32} />,
      color: "border-emerald-100 bg-emerald-50/50 text-emerald-700" 
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      {/* Header Section */}
      <div className="bg-[#0F5B55] text-white py-16 px-8 text-center relative overflow-hidden">
        <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Browse by Category</h1>
            <p className="text-[#CCFBF1] text-lg max-w-2xl mx-auto font-light">
              Explore our extensive range of architectural and decorative glass solutions.
            </p>
        </div>
        {/* Abstract Pattern overlay */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link to="/shop" key={cat.id} className="group block">
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between">
                
                {/* Top Part */}
                <div className="flex justify-between items-start mb-6">
                   <div className={`p-4 rounded-2xl border ${cat.color}`}>
                      {cat.icon}
                   </div>
                   <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#0F5B55] group-hover:text-white transition-colors duration-300">
                      <ArrowRight size={20} />
                   </div>
                </div>

                {/* Content */}
                <div>
                   <h3 className="text-2xl font-serif font-bold text-[#111827] mb-3 group-hover:text-[#0F5B55] transition-colors">{cat.title}</h3>
                   <p className="text-gray-500 text-sm leading-relaxed mb-6">{cat.desc}</p>
                </div>

                {/* Footer */}
                <div className="pt-6 border-t border-gray-50 flex justify-between items-center">
                   <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Available Stock</span>
                   <span className="text-[#0F5B55] font-bold bg-[#E0F2F1] px-3 py-1 rounded-full text-sm">{cat.count}</span>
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