import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 min-h-screen">
        
        {/* Left Side - Contact Info */}
        <div className="p-8 md:p-20 flex flex-col justify-center">
            
            <div className="inline-block mb-6">
               <span className="px-4 py-1.5 rounded-full border border-teal-100 bg-teal-50 text-[#317B78] text-xs font-bold tracking-widest uppercase">
                 Get In Touch
               </span>
            </div>

            {/* FONT FIXED: Using Inter (font-sans) instead of Serif */}
            <h1 className="text-5xl md:text-6xl font-bold text-[#111827] mb-6 leading-tight tracking-tight font-sans">
              We'd love to hear from you.
            </h1>
            
            <p className="text-gray-500 text-lg mb-12 font-light max-w-md">
              Whether you are an architect looking for bulk orders, a vendor needing support, or just want to say hello.
            </p>

            <div className="space-y-8">
               <div className="flex items-start gap-6">
                  <div className="p-3 rounded-2xl border border-gray-100 shadow-sm text-[#317B78]">
                     <Phone size={24} />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-900 text-lg mb-1">Phone</h3>
                     <p className="text-gray-500">+91 98765 43210</p>
                     <p className="text-gray-400 text-sm">Mon-Fri, 9am - 6pm IST</p>
                  </div>
               </div>

               <div className="flex items-start gap-6">
                  <div className="p-3 rounded-2xl border border-gray-100 shadow-sm text-[#317B78]">
                     <Mail size={24} />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-900 text-lg mb-1">Email</h3>
                     <p className="text-gray-500">hello@glazzarto.com</p>
                     <p className="text-gray-400 text-sm">24/7 Digital Support</p>
                  </div>
               </div>

               <div className="flex items-start gap-6">
                  <div className="p-3 rounded-2xl border border-gray-100 shadow-sm text-[#317B78]">
                     <MapPin size={24} />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-900 text-lg mb-1">Headquarters</h3>
                     <p className="text-gray-500">123 Crystal Tower, Bandra West</p>
                     <p className="text-gray-500">Mumbai, Maharashtra 400050</p>
                  </div>
               </div>
            </div>
        </div>

        {/* Right Side - Form */}
        <div className="bg-[#E0F2F1]/50 p-8 md:p-20 flex items-center justify-center">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl w-full max-w-lg">
               <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-900">First Name</label>
                        <input type="text" placeholder="John" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[#317B78] transition" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-900">Last Name</label>
                        <input type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[#317B78] transition" />
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-900">Email Address</label>
                     <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[#317B78] transition" />
                  </div>

                  <div className="space-y-2">
                     <label className="text-sm font-bold text-gray-900">Message</label>
                     <textarea rows="4" placeholder="How can we help?" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[#317B78] transition resize-none"></textarea>
                  </div>

                  <button className="w-full bg-[#317B78] text-white font-bold text-lg py-4 rounded-xl hover:bg-[#25605d] transition shadow-lg shadow-[#317B78]/20 flex items-center justify-center gap-2">
                     <Send size={20} /> Send Message
                  </button>
               </form>
            </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;