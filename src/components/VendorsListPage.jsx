import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';

const VendorCard = ({ name, type, badge, img, desc }) => (
  <div className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-xl transition group">
     <div className="flex items-center gap-4 mb-6">
        <img src={img} alt={name} className="w-16 h-16 rounded-full object-cover ring-4 ring-gray-50" />
        <div>
           <h3 className="font-bold text-lg text-gray-900">{name}</h3>
           <p className="text-teal-600 text-sm">{type}</p>
        </div>
        {badge === 'Gold' && <div className="ml-auto bg-yellow-100 text-yellow-700 p-2 rounded-full"><Award size={20} /></div>}
        {badge === 'Silver' && <div className="ml-auto bg-gray-100 text-gray-600 p-2 rounded-full"><ShieldCheck size={20} /></div>}
     </div>
     <p className="text-gray-500 text-sm mb-6 leading-relaxed">{desc}</p>
     <button className="w-full py-2 border border-teal-900 text-teal-900 rounded-lg font-bold hover:bg-teal-900 hover:text-white transition">View Profile</button>
  </div>
);

const VendorsListPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-8">
       <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">Our Artisans & Studios</h1>
          <p className="text-gray-500 mb-12">Connect with verified sellers from across the globe.</p>

          <div className="grid md:grid-cols-3 gap-8">
             <VendorCard 
                name="CrystalWare Studio" 
                type="Glassware Specialist" 
                badge="Gold"
                img="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&fit=crop"
                desc="Specializing in premium lead-free crystal for luxury dining experiences. 15 years of craftsmanship."
             />
             <VendorCard 
                name="Lumina Lights" 
                type="Lighting Designer" 
                badge="Silver"
                img="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&fit=crop"
                desc="Modern hand-blown glass pendants and chandeliers for contemporary homes."
             />
             <VendorCard 
                name="Mosaic Masters" 
                type="Art Decor" 
                badge="Silver"
                img="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&fit=crop"
                desc="Intricate mosaic pieces created using recycled glass materials."
             />
          </div>
       </div>
    </div>
  );
};

export default VendorsListPage;