import React, { useState } from 'react';
import { UploadCloud, Check, ChevronRight, ChevronLeft, Image as ImageIcon, X } from 'lucide-react';

const AddProductWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    price: '',
    stock: '',
    sku: ''
  });

  const steps = [
    { id: 1, label: 'Basic Info' },
    { id: 2, label: 'Upload Products' },
    { id: 3, label: 'Product Details' },
    { id: 4, label: 'Pricing & Stock' }
  ];

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const handlePrev = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  // --- SUB-COMPONENTS FOR EACH STEP ---

  const Step1_BasicInfo = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Vendor Name</label>
          <input 
            type="text" 
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
            placeholder="e.g. Acme Crafts"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
          <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none bg-white">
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
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none resize-none"
          placeholder="Describe your brand in a few sentences..."
        ></textarea>
      </div>
    </div>
  );

  const Step2_Uploads = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="border-2 border-dashed border-teal-200 bg-teal-50/50 rounded-2xl h-80 flex flex-col items-center justify-center cursor-pointer hover:bg-teal-50 transition group">
        <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
          <UploadCloud size={32} />
        </div>
        <h3 className="text-lg font-bold text-teal-900">Click or drag product images</h3>
        <p className="text-sm text-teal-600 mt-2">Supports JPG, PNG and WEBP. High resolution recommended.</p>
      </div>
      
      <div className="mt-6 grid grid-cols-4 gap-4">
        
        {[1, 2].map((i) => (
           <div key={i} className="relative aspect-square bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
              <ImageIcon className="text-gray-300" />
              <button className="absolute -top-2 -right-2 bg-white text-red-500 rounded-full p-1 shadow-md border border-gray-100 hover:bg-red-50">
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
        <input 
          type="text" 
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none"
          placeholder="e.g. Minimalist Ceramic Vase"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Tags (Press Enter)</label>
        <input 
          type="text" 
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none"
          placeholder="Type tag and press enter..."
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
         <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Material</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3" placeholder="e.g. Stoneware" />
         </div>
         <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Size</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3" placeholder="e.g. 12x12x14 cm" />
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
                   <input type="number" className="w-full border border-gray-300 rounded px-3 py-2" placeholder="0.00" />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Discounted Price (₹)</label>
                   <input type="number" className="w-full border border-gray-300 rounded px-3 py-2" placeholder="0.00" />
                </div>
             </div>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
             <h4 className="font-bold text-gray-800 mb-4">Inventory</h4>
             <div className="space-y-4">
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">SKU (Stock Keeping Unit)</label>
                   <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" value="PROD-001" readOnly />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Stock Quantity</label>
                   <input type="number" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue={100} />
                </div>
             </div>
          </div>
       </div>

       {/* Preview Card (Mini) */}
       <div className="flex items-center p-4 bg-teal-50 border border-teal-100 rounded-lg">
          <div className="w-16 h-16 bg-white rounded-md border border-teal-200 mr-4"></div>
          <div>
             <h5 className="font-bold text-teal-900">Ready to Publish?</h5>
             <p className="text-xs text-teal-700">Your product will be reviewed within 24 hours.</p>
          </div>
       </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      
      {/* Wizard Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Add New Product</h1>
        <p className="text-gray-500 text-sm">Follow the steps to list your item on Glazzarto.</p>
      </div>

      {/* Progress Bar Container */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Steps Indicator */}
        <div className="bg-gray-50 border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isActive = step.id === currentStep;
              const isCompleted = step.id < currentStep;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold mr-3 transition-colors duration-300
                    ${isActive ? 'bg-teal-600 text-white shadow-lg shadow-teal-200' : isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-200 text-gray-500'}
                  `}>
                    {isCompleted ? <Check size={16} /> : step.id}
                  </div>
                  <span className={`text-sm font-medium ${isActive ? 'text-teal-800' : 'text-gray-400 hidden md:block'}`}>
                    {step.label}
                  </span>
                  {index < steps.length - 1 && (
                    <div className="w-12 h-0.5 bg-gray-200 mx-4 hidden md:block"></div>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Progress Line */}
          <div className="h-1 bg-gray-100 mt-4 rounded-full overflow-hidden">
             <div 
               className="h-full bg-teal-500 transition-all duration-500 ease-in-out" 
               style={{ width: `${(currentStep / 4) * 100}%` }}
             ></div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8 min-h-[400px]">
          {currentStep === 1 && <Step1_BasicInfo />}
          {currentStep === 2 && <Step2_Uploads />}
          {currentStep === 3 && <Step3_Details />}
          {currentStep === 4 && <Step4_Pricing />}
        </div>

        {/* Footer Actions */}
        <div className="bg-gray-50 px-8 py-4 border-t border-gray-200 flex justify-between items-center">
          <button 
            onClick={handlePrev}
            disabled={currentStep === 1}
            className={`flex items-center px-6 py-2 rounded-lg font-medium transition ${currentStep === 1 ? 'opacity-50 cursor-not-allowed text-gray-400' : 'text-gray-600 hover:bg-gray-200'}`}
          >
            <ChevronLeft size={20} className="mr-1" /> Back
          </button>

          <button 
            onClick={handleNext}
            className="flex items-center bg-teal-900 text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-teal-800 hover:translate-x-1 transition"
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