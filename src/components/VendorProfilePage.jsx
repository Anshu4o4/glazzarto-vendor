import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Calendar, CheckCircle, Mail, ArrowLeft, ShoppingBag } from 'lucide-react';

const VendorProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // COMPLETE VENDOR DATABASE (Matches VendorsListPage)
  const vendorsDB = [
    {
      id: 1,
      name: "CrystalWare Studio",
      role: "Glassware Specialist",
      joined: "2019",
      location: "Mumbai, Maharashtra",
      avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
      cover: "https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg?auto=compress&cs=tinysrgb&w=1600",
      about: "We specialize in premium lead-free crystal for luxury dining experiences. With over 15 years of craftsmanship, our studio combines traditional blowing techniques with modern precision."
    },
    {
      id: 2,
      name: "Lumina Lights",
      role: "Lighting Designer",
      joined: "2021",
      location: "Bangalore, Karnataka",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400",
      cover: "https://images.pexels.com/photos/1123260/pexels-photo-1123260.jpeg?auto=compress&cs=tinysrgb&w=1600",
      about: "Creating modern hand-blown glass pendants and chandeliers. We focus on sustainable materials and energy-efficient designs that light up contemporary homes."
    },
    {
      id: 3,
      name: "Mosaic Masters",
      role: "Art Decor",
      joined: "2020",
      location: "Jaipur, Rajasthan",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
      cover: "https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&w=1600",
      about: "Intricate mosaic pieces created using recycled glass materials. We turn discarded glass into vibrant, eco-friendly art that brings walls and spaces to life."
    },
    {
      id: 4,
      name: "Vetro Moderno",
      role: "Architectural Glass",
      joined: "2018",
      location: "Delhi, NCR",
      avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400",
      cover: "https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg?auto=compress&cs=tinysrgb&w=1600",
      about: "High-end architectural glass solutions including smart glass partitions, toughened glass railings, and custom-cut mirrors for luxury residential and commercial interiors."
    },
    {
      id: 5,
      name: "Heritage Glass",
      role: "Stained Glass",
      joined: "2015",
      location: "Kolkata, West Bengal",
      avatar: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400",
      cover: "https://images.pexels.com/photos/2062369/pexels-photo-2062369.jpeg?auto=compress&cs=tinysrgb&w=1600",
      about: "Dedicated to the restoration and creation of traditional stained glass panels. We keep the ancient art alive by blending historical techniques with modern durability."
    },
    {
      id: 6,
      name: "Fusion Tableware",
      role: "Kitchen & Dining",
      joined: "2022",
      location: "Pune, Maharashtra",
      avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=400",
      cover: "https://images.pexels.com/photos/4259140/pexels-photo-4259140.jpeg?auto=compress&cs=tinysrgb&w=1600",
      about: "Durable, heat-resistant borosilicate glassware for the modern kitchen. Our products are designed for functionality, meeting the demands of daily use without compromising elegance."
    }
  ];

  // Find vendor or default to first one if ID not found
  const vendor = vendorsDB.find(v => v.id === parseInt(id)) || vendorsDB[0];

  // Dummy products specific to the vendor profile view
  const vendorProducts = [
    { id: 101, name: "Signature Item", price: 1200, img: "https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 102, name: "Premium Collection", price: 3500, img: "https://images.pexels.com/photos/602750/pexels-photo-602750.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 103, name: "Limited Edition", price: 2100, img: "https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=400" },
  ];

  return (
    <div className="bg-white min-h-screen font-sans">
      
      {/* Cover Image */}
      <div className="h-64 md:h-80 w-full overflow-hidden relative bg-gray-200">
        <img src={vendor.cover} alt="Cover" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20"></div>
        <button onClick={() => navigate(-1)} className="absolute top-6 left-6 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition">
            <ArrowLeft size={24} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-8">
        
        {/* Profile Header */}
        <div className="relative -mt-20 mb-12 flex flex-col md:flex-row items-end md:items-center gap-6">
            <div className="w-40 h-40 rounded-3xl border-4 border-white shadow-xl overflow-hidden bg-white">
                <img src={vendor.avatar} alt={vendor.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 pb-2">
                <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-3xl font-bold text-gray-900 font-sans">{vendor.name}</h1>
                    <CheckCircle size={20} className="text-[#317B78] fill-[#E0F2F1]" />
                </div>
                <p className="text-gray-500 font-medium font-sans">{vendor.role}</p>
            </div>
            <div className="flex gap-3 pb-2 w-full md:w-auto">
                <button className="flex-1 md:flex-none px-6 py-3 bg-[#317B78] text-white rounded-xl font-bold hover:bg-[#25605d] transition shadow-lg shadow-[#317B78]/20 flex items-center justify-center gap-2 font-sans">
                    <Mail size={18} /> Contact
                </button>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-20">
            
            {/* Sidebar Info */}
            <div className="space-y-8">
                <div className="bg-[#F8FAFC] p-6 rounded-3xl border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4 font-sans">Vendor Details</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-gray-600">
                            <MapPin size={20} className="text-[#317B78]" />
                            <span className="font-sans">{vendor.location}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                            <Calendar size={20} className="text-[#317B78]" />
                            <span className="font-sans">Joined {vendor.joined}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                            <Star size={20} className="text-yellow-400 fill-yellow-400" />
                            <span className="font-sans">4.9 Rating (128 Reviews)</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-3 font-sans">About</h3>
                    <p className="text-gray-600 leading-relaxed font-sans text-sm">{vendor.about}</p>
                </div>
            </div>

            {/* Main Content - Products */}
            <div className="md:col-span-2">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 font-sans">Shop Collection</h2>
                    <span className="text-sm font-bold text-gray-400 font-sans">12 Products</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {vendorProducts.map(p => (
                        <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="bg-white border border-gray-100 rounded-3xl p-4 hover:shadow-xl transition-all cursor-pointer group">
                            <div className="h-48 rounded-2xl bg-gray-100 mb-4 overflow-hidden relative">
                                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1 font-sans">{p.name}</h3>
                            <div className="flex justify-between items-center">
                                <span className="text-[#317B78] font-bold font-sans">₹{p.price}</span>
                                <button className="p-2 bg-gray-50 rounded-full hover:bg-[#317B78] hover:text-white transition">
                                    <ShoppingBag size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default VendorProfilePage;