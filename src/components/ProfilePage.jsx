import React from 'react';
import { Upload, Save } from 'lucide-react';

const ProfilePage = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto">
       <div className="flex justify-between items-center mb-10">
          <div>
             <h1 className="text-2xl font-bold text-gray-800">Profile & Business</h1>
             <p className="text-gray-500">Manage your business information visible to customers</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-2 rounded-xl border border-gray-100 shadow-sm">
             <div className="text-right pl-2">
                <div className="text-xs font-bold text-gray-500 uppercase">Completion</div>
                <div className="text-sm text-[#0F5B55] font-bold">85%</div>
             </div>
             <div className="w-12 h-12 rounded-full border-4 border-gray-100 flex items-center justify-center relative">
                 <div className="absolute inset-0 border-4 border-[#0F5B55] rounded-full border-l-transparent border-b-transparent rotate-45"></div>
                 <span className="text-xs font-bold text-gray-700">85%</span>
             </div>
          </div>
       </div>

       <div className="space-y-8">
          {/* Logo Section */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
             <h3 className="font-bold text-lg text-gray-800 mb-6">Business Logo</h3>
             <div className="flex items-center gap-8">
                <div className="w-24 h-24 bg-[#0F5B55] rounded-2xl flex items-center justify-center text-white text-3xl font-serif font-bold shadow-lg">
                   CW
                </div>
                <div>
                   <button className="flex items-center gap-2 border border-gray-300 px-5 py-2.5 rounded-xl hover:bg-gray-50 text-sm font-bold text-gray-700 mb-2 transition">
                      <Upload size={18} /> Upload New Logo
                   </button>
                   <p className="text-xs text-gray-400">Recommended: 400x400px, JPG or PNG.</p>
                </div>
             </div>
          </div>

          {/* Form Section */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
             <h3 className="font-bold text-lg text-gray-800 mb-6">Business Information</h3>
             <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Business Name</label>
                   <input type="text" defaultValue="CrystalWare Studio" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none text-gray-800" />
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">GST / Tax ID</label>
                   <input type="text" placeholder="Enter GST Number" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none" />
                </div>
             </div>

             <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-2">Business Address</label>
                <input type="text" defaultValue="123 Artisan Way, Crystal District, New York" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none text-gray-800" />
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                   <input type="email" defaultValue="crystal@glazzarto.com" className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 text-gray-500 cursor-not-allowed" disabled />
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                   <input type="text" defaultValue="+91 925 123-4567" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none text-gray-800" />
                </div>
             </div>
          </div>
          
          <div className="flex justify-end">
             <button className="bg-[#0F5B55] text-white px-10 py-3.5 rounded-xl font-bold flex items-center gap-2 hover:bg-[#0b4641] shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1">
                <Save size={20} /> Save Changes
             </button>
          </div>
       </div>
    </div>
  );
};

export default ProfilePage;