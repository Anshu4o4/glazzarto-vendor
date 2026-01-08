import React from 'react';
import { useNavigate } from 'react-router-dom';

const VendorsListPage = () => {
  const navigate = useNavigate();

  // Vendor Data with Reliable Pexels Avatars
  const vendors = [
    {
      id: 1,
      name: "CrystalWare Studio",
      category: "Glassware Specialist",
      badge: "Gold Vendor",
      img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400", // Smiling Man
      desc: "Specializing in premium lead-free crystal for luxury dining experiences. 15 years of craftsmanship and international shipping."
    },
    {
      id: 2,
      name: "Lumina Lights",
      category: "Lighting Designer",
      badge: "Silver Vendor",
      img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400", // Woman
      desc: "Modern hand-blown glass pendants and chandeliers for contemporary homes. Known for unique color blends and minimalist designs."
    },
    {
      id: 3,
      name: "Mosaic Masters",
      category: "Art Decor",
      badge: "Silver Vendor",
      img: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400", // Man with glasses
      desc: "Intricate mosaic pieces created using recycled glass materials. Eco-friendly art that brings walls to life."
    },
    {
      id: 4,
      name: "Vetro Moderno",
      category: "Architectural Glass",
      badge: "Gold Vendor",
      img: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400", // Man
      desc: "High-end architectural glass solutions including smart glass partitions and custom-cut mirrors for luxury interiors."
    },
    {
      id: 5,
      name: "Heritage Glass",
      category: "Stained Glass",
      badge: "Silver Vendor",
      img: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400", // Woman
      desc: "Restoration and creation of traditional stained glass panels. Keeping the ancient art alive with modern techniques."
    },
    {
      id: 6,
      name: "Fusion Tableware",
      category: "Kitchen & Dining",
      badge: "Gold Vendor",
      img: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=400", // Man with beard
      desc: "Durable, heat-resistant borosilicate glassware for the modern kitchen. Functionality meets elegance."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
        
        {/* Header - Font Forced to Inter */}
        <div className="bg-[#317B78] text-white py-20 px-8 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-sans">Our Artisans & Studios</h1>
            <p className="text-[#CCFBF1] text-lg max-w-2xl mx-auto font-light font-sans">Connect with verified sellers from across the globe.</p>
        </div>

        <div className="max-w-7xl mx-auto px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {vendors.map(vendor => (
                    <div key={vendor.id} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                        
                        {/* Avatar */}
                        <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-gray-50 shadow-inner">
                            <img src={vendor.img} alt={vendor.name} className="w-full h-full object-cover" />
                        </div>
                        
                        {/* Name - Font Forced to Inter */}
                        <h3 className="text-2xl font-bold text-[#111827] mb-1 font-sans">{vendor.name}</h3>
                        <span className="text-[#317B78] font-medium text-sm mb-4 font-sans">{vendor.category}</span>
                        
                        {/* Badge */}
                        <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-6 ${vendor.badge === 'Gold Vendor' ? 'bg-yellow-50 text-yellow-700 border border-yellow-100' : 'bg-gray-100 text-gray-600 border border-gray-200'} font-sans`}>
                           {vendor.badge}
                        </span>

                        <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow font-sans">
                            {vendor.desc}
                        </p>

                        {/* Navigation Button */}
                        <button 
                            onClick={() => navigate(`/vendor/${vendor.id}`)}
                            className="w-full py-3 rounded-xl border border-[#317B78] text-[#317B78] font-bold hover:bg-[#317B78] hover:text-white transition-colors duration-300 font-sans"
                        >
                            View Profile
                        </button>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default VendorsListPage;