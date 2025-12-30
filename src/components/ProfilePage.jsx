import React from 'react';
import { Upload, Save } from 'lucide-react';

const ProfilePage = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
       <div className="flex justify-between items-center mb-8">
          <div>
             <h1 className="text-2xl font-bold text-gray-800">Profile & Business</h1>
             <p className="text-gray-500">Manage your business information visible to customers</p>
          </div>
          <div className="flex items-center gap-2">
             <div className="text-right mr-4">
                <div className="text-sm font-bold text-gray-700">Profile Completion</div>
                <div className="text-xs text-teal-600 font-bold">85%</div>
             </div>
             <div className="w-12 h-12 rounded-full border-4 border-gray-200 flex items-center justify-center relative">
                 <div className="absolute inset-0 border-4 border-teal-500 rounded-full border-l-transparent border-b-transparent rotate-45"></div>
                 <span className="text-xs font-bold">85%</span>
             </div>
          </div>
       </div>

       <div className="space-y-6">
          
          {/* Logo Section */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
             <h3 className="font-bold text-gray-800 mb-4">Business Logo</h3>
             <div className="flex items-center gap-6">
                <div className="w-24 h-24 bg-teal-900 rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                   CW
                </div>
                <div>
                   <button className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm font-medium mb-2">
                      <Upload size={16} /> Upload New Logo
                   </button>
                   <p className="text-xs text-gray-400">Recommended: 400x400px, JPG or PNG.</p>
                </div>
             </div>
          </div>

          {/* Form Section */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
             <h3 className="font-bold text-gray-800 mb-6">Business Information</h3>
             <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Business Name</label>
                   <input type="text" defaultValue="CrystalWare Studio" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">GST / Tax ID</label>
                   <input type="text" placeholder="Enter GST Number" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                </div>
             </div>

             <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-2">Business Address</label>
                <input type="text" defaultValue="123 Artisan Way, Crystal District, New York" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                   <input type="email" defaultValue="crystal@glazzarto.com" className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-50" disabled />
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                   <input type="text" defaultValue="+91 925 123-4567" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
                </div>
             </div>
          </div>
          
          <div className="flex justify-end">
             <button className="bg-teal-900 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-teal-800 shadow-lg">
                <Save size={18} /> Save Changes
             </button>
          </div>

       </div>
    </div>
  );
};

export default ProfilePage;