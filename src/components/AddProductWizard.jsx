import React, { useState } from 'react';
import { UploadCloud, Check, ChevronRight, ChevronLeft, Image as ImageIcon, X } from 'lucide-react';

const AddProductWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  
  const steps = [
    { id: 1, label: 'Basic Info' },
    { id: 2, label: 'Upload Products' },
    { id: 3, label: 'Product Details' },
    { id: 4, label: 'Pricing & Stock' }
  ];

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const handlePrev = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  // --- SUB-COMPONENTS ---
  const Step1_BasicInfo = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Vendor Name</label>
          <input 
            type="text" 
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none transition"
            placeholder="e.g. Acme Crafts"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
          <select className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none bg-white">
            <option>Select a Category</option>
            <option>Glassware</option>
            <option>Ceramics</option>
            <option>Decor</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Short Description</label>
        <textarea 
          rows="4" 
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none resize-none"
          placeholder="Describe your brand in a few sentences..."
        ></textarea>
      </div>
    </div>
  );

  const Step2_Uploads = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="border-2 border-dashed border-[#0F5B55]/30 bg-[#F0FDFA] rounded-2xl h-80 flex flex-col items-center justify-center cursor-pointer hover:bg-[#CCFBF1] transition group">
        <div className="w-16 h-16 bg-white text-[#0F5B55] rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition">
          <UploadCloud size={32} />
        </div>
        <h3 className="text-lg font-bold text-[#0F5B55]">Click or drag product images</h3>
        <p className="text-sm text-gray-500 mt-2">Supports JPG, PNG and WEBP. High resolution recommended.</p>
      </div>
      <div className="mt-6 grid grid-cols-4 gap-4">
        {[1, 2].map((i) => (
           <div key={i} className="relative aspect-square bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-center">
              <ImageIcon className="text-gray-300" />
              <button className="absolute -top-2 -right-2 bg-white text-red-500 rounded-full p-1.5 shadow-md border border-gray-100 hover:bg-red-50 transition">
                <X size={14} />
              </button>
           </div>
        ))}
      </div>
    </div>
  );

  const Step3_Details = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Product Title</label>
        <input type="text" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none" placeholder="e.g. Minimalist Ceramic Vase" />
      </div>
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Tags (Press Enter)</label>
        <input type="text" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none" placeholder="Type tag and press enter..." />
      </div>
      <div className="grid grid-cols-2 gap-6">
         <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Material</label>
            <input type="text" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none" placeholder="e.g. Stoneware" />
         </div>
         <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Size</label>
            <input type="text" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#0F5B55] outline-none" placeholder="e.g. 12x12x14 cm" />
         </div>
      </div>
    </div>
  );

  const Step4_Pricing = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
       <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
             <h4 className="font-bold text-gray-800 mb-4">Pricing</h4>
             <div className="space-y-4">
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Regular Price (₹)</label>
                   <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-[#0F5B55] outline-none" placeholder="0.00" />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Discounted Price (₹)</label>
                   <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-[#0F5B55] outline-none" placeholder="0.00" />
                </div>
             </div>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
             <h4 className="font-bold text-gray-800 mb-4">Inventory</h4>
             <div className="space-y-4">
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">SKU</label>
                   <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-100" value="PROD-001" readOnly />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Stock Quantity</label>
                   <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-[#0F5B55] outline-none" defaultValue={100} />
                </div>
             </div>
          </div>
       </div>
       <div className="flex items-center p-4 bg-[#F0FDFA] border border-[#CCFBF1] rounded-xl">
          <div className="w-16 h-16 bg-white rounded-lg border border-gray-200 mr-4 shadow-sm"></div>
          <div>
             <h5 className="font-bold text-[#0F5B55]">Ready to Publish?</h5>
             <p className="text-xs text-gray-600">Your product will be reviewed within 24 hours.</p>
          </div>
       </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Add New Product</h1>
        <p className="text-gray-500 text-sm">Follow the steps to list your item on Glazzarto.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Progress Header */}
        <div className="bg-gray-50 border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between relative z-10">
            {steps.map((step, index) => {
              const isActive = step.id === currentStep;
              const isCompleted = step.id < currentStep;
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold mr-3 transition-colors duration-300 border-2
                    ${isActive ? 'bg-[#0F5B55] text-white border-[#0F5B55] shadow-lg' : isCompleted ? 'bg-[#10B981] text-white border-[#10B981]' : 'bg-white text-gray-400 border-gray-200'}
                  `}>
                    {isCompleted ? <Check size={18} /> : step.id}
                  </div>
                  <span className={`text-sm font-bold ${isActive ? 'text-[#0F5B55]' : 'text-gray-400 hidden md:block'}`}>
                    {step.label}
                  </span>
                  {index < steps.length - 1 && (
                    <div className="w-16 h-0.5 bg-gray-200 mx-4 hidden md:block"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-10 min-h-[450px]">
          {currentStep === 1 && <Step1_BasicInfo />}
          {currentStep === 2 && <Step2_Uploads />}
          {currentStep === 3 && <Step3_Details />}
          {currentStep === 4 && <Step4_Pricing />}
        </div>

        <div className="bg-gray-50 px-8 py-5 border-t border-gray-200 flex justify-between items-center">
          <button 
            onClick={handlePrev} disabled={currentStep === 1}
            className={`flex items-center px-6 py-2.5 rounded-xl font-bold transition ${currentStep === 1 ? 'opacity-0' : 'text-gray-600 hover:bg-gray-200'}`}
          >
            <ChevronLeft size={20} className="mr-1" /> Back
          </button>
          <button 
            onClick={handleNext}
            className="flex items-center bg-[#0F5B55] text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-[#0b4641] hover:translate-x-1 transition"
          >
            {currentStep === 4 ? 'Publish Product' : 'Continue'} 
            {currentStep !== 4 && <ChevronRight size={20} className="ml-2" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddProductWizard;