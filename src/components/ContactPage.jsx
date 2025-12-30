import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white relative">
       {/* Background Decoration */}
       <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-50/50 clip-path-diagonal"></div>

       <div className="max-w-7xl mx-auto px-8 py-20 relative z-10 grid md:grid-cols-2 gap-16">
          <div>
             <h1 className="text-5xl font-serif font-bold text-teal-900 mb-6">Get in Touch</h1>
             <p className="text-gray-500 text-lg mb-12">Whether you are an architect looking for bulk orders or a vendor needing support, we are here.</p>
             
             <div className="space-y-8">
                <div className="flex items-start gap-4">
                   <div className="bg-teal-100 p-3 rounded-lg text-teal-700"><Phone size={24} /></div>
                   <div>
                      <h4 className="font-bold text-gray-900">Phone</h4>
                      <p className="text-gray-600">+91 98765 43210</p>
                      <p className="text-gray-400 text-sm">Mon-Fri, 9am - 6pm IST</p>
                   </div>
                </div>
                <div className="flex items-start gap-4">
                   <div className="bg-teal-100 p-3 rounded-lg text-teal-700"><Mail size={24} /></div>
                   <div>
                      <h4 className="font-bold text-gray-900">Email</h4>
                      <p className="text-gray-600">hello@glazzarto.com</p>
                      <p className="text-gray-400 text-sm">24/7 Support</p>
                   </div>
                </div>
                <div className="flex items-start gap-4">
                   <div className="bg-teal-100 p-3 rounded-lg text-teal-700"><MapPin size={24} /></div>
                   <div>
                      <h4 className="font-bold text-gray-900">Headquarters</h4>
                      <p className="text-gray-600">123 Crystal Tower, Bandra West</p>
                      <p className="text-gray-600">Mumbai, Maharashtra 400050</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="bg-white shadow-2xl rounded-3xl p-8 border border-gray-100">
             <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                   <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                      <input className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="John" />
                   </div>
                   <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                      <input className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="Doe" />
                   </div>
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                   <input className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="john@example.com" />
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                   <textarea rows="4" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="How can we help?"></textarea>
                </div>
                <button className="w-full bg-teal-900 text-white font-bold py-4 rounded-xl hover:bg-teal-800 transition flex items-center justify-center gap-2">
                   <Send size={18} /> Send Message
                </button>
             </form>
          </div>
       </div>
    </div>
  );
};

export default ContactPage;