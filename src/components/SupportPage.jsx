import React from 'react';
import { HelpCircle, FileText, MessageCircle, ChevronDown } from 'lucide-react';

const SupportPage = () => {
  return (
    <div className="bg-[#F8FAFC] min-h-screen flex flex-col font-sans">
      
      {/* Hero Section */}
      <div className="bg-[#0F5B55] text-white py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10">
           <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">How can we help?</h1>
           <p className="text-[#CCFBF1] text-lg max-w-xl mx-auto mb-8 font-light">Search our knowledge base or get in touch with our expert support team.</p>
           
           {/* Search Bar */}
           <div className="max-w-xl mx-auto relative">
              <input 
                type="text" 
                placeholder="Search for answers (e.g. 'Refunds', 'Shipping')" 
                className="w-full py-4 pl-6 pr-12 rounded-full text-gray-800 focus:outline-none shadow-lg"
              />
              <button className="absolute right-2 top-2 p-2 bg-[#2DD4BF] rounded-full text-[#0F5B55]">
                 <HelpCircle size={20} />
              </button>
           </div>
        </div>
      </div>

      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-16 grid md:grid-cols-2 gap-16">
        
        {/* Contact Form */}
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-[#E0F2F1] rounded-xl text-[#0F5B55]"><MessageCircle size={24} /></div>
             <h2 className="text-2xl font-bold text-[#111827]">Submit a Ticket</h2>
          </div>
          
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-[#111827] mb-2">Issue Type</label>
              <select className="w-full border border-gray-200 bg-[#F8FAFC] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none">
                <option>Order Status</option>
                <option>Broken/Damaged Item</option>
                <option>Vendor Inquiry</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-[#111827] mb-2">Message</label>
              <textarea rows="5" className="w-full border border-gray-200 bg-[#F8FAFC] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none resize-none" placeholder="Describe your issue detailedly..."></textarea>
            </div>
            <button className="w-full bg-[#0F5B55] hover:bg-[#0b4641] text-white font-bold py-3.5 rounded-xl transition-colors shadow-md">
              Submit Request
            </button>
          </form>
        </div>

        {/* FAQs */}
        <div>
          <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-[#E0F2F1] rounded-xl text-[#0F5B55]"><FileText size={24} /></div>
             <h2 className="text-2xl font-bold text-[#111827]">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
               { q: "How do I track my glass shipment?", a: "Once your vendor dispatches the glass, you will receive a tracking link via SMS and Email. You can also check the 'Orders' tab in your dashboard." },
               { q: "What if the glass arrives broken?", a: "We have a 100% Replacement Guarantee for transit damage. Please take a photo immediately upon delivery and upload it within 24 hours." },
               { q: "Can I cancel a custom cut order?", a: "Custom orders can only be cancelled within 2 hours of placement before the cutting process begins." }
            ].map((faq, i) => (
               <details key={i} className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 cursor-pointer">
                  <summary className="font-bold text-[#111827] flex justify-between items-center list-none">
                     {faq.q}
                     <ChevronDown className="text-[#0F5B55] group-open:rotate-180 transition-transform" size={20} />
                  </summary>
                  <p className="text-[#4B5563] mt-4 text-sm leading-relaxed border-t border-gray-100 pt-4">
                     {faq.a}
                  </p>
               </details>
            ))}
          </div>
          
          <div className="mt-10 bg-[#E0F2F1] p-8 rounded-3xl border border-[#CCFBF1] text-center">
             <h3 className="font-bold text-[#0F5B55] text-lg">Need urgent help?</h3>
             <p className="text-[#0F5B55]/80 text-sm mt-2">Call our dedicated support line.</p>
             <p className="text-3xl font-serif font-bold text-[#0F5B55] mt-3 tracking-wide">+91 98765 43210</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;