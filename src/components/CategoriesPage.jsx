import React from 'react';
import { Link } from 'react-router-dom';

const CategoriesPage = () => {
  const categories = [
    { id: 1, title: "Toughened Glass", desc: "High strength safety glass for heavy duty use.", count: "120+ Products", color: "bg-blue-50" },
    { id: 2, title: "Laminated Glass", desc: "Soundproof and secure double-layer glass.", count: "85+ Products", color: "bg-teal-50" },
    { id: 3, title: "Frosted & Etched", desc: "Privacy glass with decorative patterns.", count: "200+ Products", color: "bg-emerald-50" },
    { id: 4, title: "Reflective Glass", desc: "Heat reflective glass for exterior facades.", count: "60+ Products", color: "bg-gray-100" },
    { id: 5, title: "Tinted Glass", desc: "Colored glass for aesthetics and UV protection.", count: "90+ Products", color: "bg-orange-50" },
    { id: 6, title: "Smart Glass", desc: "Switchable privacy glass technology.", count: "45+ Products", color: "bg-purple-50" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-teal-900 mb-4">Browse by Category</h1>
          <p className="text-gray-500">Explore our extensive range of architectural and decorative glass solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link to="/shop" key={cat.id} className="group block">
              <div className={`h-64 rounded-2xl p-8 flex flex-col justify-between transition-transform transform group-hover:-translate-y-2 border border-gray-100 shadow-sm hover:shadow-xl ${cat.color}`}>
                <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{cat.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{cat.desc}</p>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">{cat.count}</span>
                    <span className="bg-white text-teal-900 w-10 h-10 rounded-full flex items-center justify-center shadow-md group-hover:bg-teal-600 group-hover:text-white transition-colors">
                        →
                    </span>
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