import React from 'react';
import { ShieldAlert, Clock, CheckCircle, HelpCircle, PackageX, AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ReturnPolicyPage = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      
      {/* 1. Header Section */}
      <div className="bg-[#317B78] text-white py-16 px-8 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
         <h1 className="text-4xl md:text-5xl font-bold mb-4 font-sans">Return & Refund Policy</h1>
         <p className="text-[#CCFBF1] text-lg max-w-2xl mx-auto font-light font-sans">
            We strive for perfection in every piece of glass. Here is how we handle issues if they arise.
         </p>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-16">
         
         {/* 2. Key Highlights Grid */}
         <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
               <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
                  <AlertTriangle size={24} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-3 font-sans">Damaged Items</h3>
               <p className="text-gray-500 text-sm leading-relaxed font-sans">
                  Report breakage within <strong>24 hours</strong> of delivery with photos. We offer instant free replacements for transit damage.
               </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
               <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mb-6">
                  <PackageX size={24} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-3 font-sans">Custom Orders</h3>
               <p className="text-gray-500 text-sm leading-relaxed font-sans">
                  Custom-cut glass is non-refundable unless there is a manufacturing defect or size discrepancy {'>'} 2mm.
               </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
               <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-6">
                  <Clock size={24} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-3 font-sans">Standard Returns</h3>
               <p className="text-gray-500 text-sm leading-relaxed font-sans">
                  Standard items (mirrors, hardware) can be returned within <strong>7 days</strong> if unused. A 15% restocking fee applies.
               </p>
            </div>
         </div>

         {/* 3. Detailed Process Section */}
         <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center font-sans">How the Refund Process Works</h2>
            
            <div className="space-y-8 relative">
               {/* Connecting Line (Desktop) */}
               <div className="hidden md:block absolute left-[27px] top-4 bottom-4 w-0.5 bg-gray-100"></div>

               {/* Step 1 */}
               <div className="flex gap-6 relative">
                  <div className="w-14 h-14 bg-[#317B78] text-white rounded-full flex items-center justify-center shrink-0 shadow-lg z-10 font-bold text-xl font-sans">1</div>
                  <div>
                     <h3 className="text-xl font-bold text-gray-900 mb-2 font-sans">Initiate Request</h3>
                     <p className="text-gray-600 font-sans">Go to your orders page or contact support. Upload clear photos if the item is damaged.</p>
                  </div>
               </div>

               {/* Step 2 */}
               <div className="flex gap-6 relative">
                  <div className="w-14 h-14 bg-white border-2 border-[#317B78] text-[#317B78] rounded-full flex items-center justify-center shrink-0 shadow-sm z-10 font-bold text-xl font-sans">2</div>
                  <div>
                     <h3 className="text-xl font-bold text-gray-900 mb-2 font-sans">Verification & Pickup</h3>
                     <p className="text-gray-600 font-sans">Our team will verify the claim within 24 hours. If approved, a reverse pickup will be scheduled.</p>
                  </div>
               </div>

               {/* Step 3 */}
               <div className="flex gap-6 relative">
                  <div className="w-14 h-14 bg-white border-2 border-gray-200 text-gray-400 rounded-full flex items-center justify-center shrink-0 shadow-sm z-10 font-bold text-xl font-sans">3</div>
                  <div>
                     <h3 className="text-xl font-bold text-gray-900 mb-2 font-sans">Refund Processed</h3>
                     <p className="text-gray-600 font-sans">Once the item reaches our warehouse and passes inspection, the refund is processed to your original payment method within 5-7 business days.</p>
                  </div>
               </div>
            </div>
         </div>

         {/* 4. CTA Box */}
         <div className="mt-12 bg-[#E0F2F1] rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#B2DFDB]">
            <div className="flex items-center gap-4">
               <div className="bg-white p-3 rounded-full text-[#317B78]">
                  <HelpCircle size={28} />
               </div>
               <div>
                  <h3 className="text-xl font-bold text-[#0F5B55] font-sans">Have a return request?</h3>
                  <p className="text-[#0F5B55]/80 font-sans">Visit our Support Center to get started immediately.</p>
               </div>
            </div>
            <Link to="/contact" className="px-8 py-3 bg-[#317B78] text-white font-bold rounded-xl hover:bg-[#25605d] transition shadow-lg shadow-[#317B78]/20 flex items-center gap-2 font-sans">
               Contact Support <ArrowRight size={18} />
            </Link>
         </div>

      </div>
    </div>
  );
};

export default ReturnPolicyPage;