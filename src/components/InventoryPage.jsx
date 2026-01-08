import React from 'react';
import { Search, Filter, RefreshCw, AlertTriangle, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const InventoryPage = () => {
  const navigate = useNavigate();

  const inventoryItems = [
    { id: 1, name: "Frosted Glass Vase", stock: 24, min: 10, status: "In Stock", lastUpdated: "2 hours ago" },
    { id: 2, name: "Crystal Wine Set", stock: 15, min: 10, status: "In Stock", lastUpdated: "1 day ago" },
    { id: 3, name: "Glass Pendant Lamp", stock: 0, min: 5, status: "Out of Stock", lastUpdated: "3 days ago" },
    { id: 4, name: "Mosaic Candle Holder", stock: 2, min: 5, status: "Low Stock", lastUpdated: "5 hours ago" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-glazzarto-dark">Inventory Management</h1>
          <p className="text-glazzarto-gray">Monitor stock levels and prevent overselling</p>
        </div>
        <button 
          onClick={() => navigate('/dashboard/add-product')}
          className="bg-glazzarto-primary text-white px-6 py-2.5 rounded-lg font-bold shadow-md hover:bg-opacity-90 transition"
        >
          Add New Product
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between h-32">
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-xs font-bold text-gray-400 uppercase">Total Stock</p>
                 <h3 className="text-3xl font-bold text-glazzarto-primary mt-1">4</h3>
              </div>
              <div className="p-2 bg-teal-50 rounded-lg text-glazzarto-primary">
                 <Package size={24} />
              </div>
           </div>
           <span className="text-xs text-gray-500">Active Products</span>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between h-32">
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-xs font-bold text-gray-400 uppercase">Low Stock Alerts</p>
                 <h3 className="text-3xl font-bold text-yellow-500 mt-1">2</h3>
              </div>
              <div className="p-2 bg-yellow-50 rounded-lg text-yellow-600">
                 <TrendingUp size={24} />
              </div>
           </div>
           <span className="text-xs text-gray-500">Below threshold</span>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between h-32">
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-xs font-bold text-gray-400 uppercase">Out of Stock</p>
                 <h3 className="text-3xl font-bold text-red-500 mt-1">1</h3>
              </div>
              <div className="p-2 bg-red-50 rounded-lg text-red-600">
                 <AlertTriangle size={24} />
              </div>
           </div>
           <span className="text-xs text-gray-500">Needs Replenishment</span>
        </div>
      </div>

      {/* Auto Stock Alert Toggle */}
      <div className="bg-[#E0F2F1] border border-glazzarto-primary/20 rounded-xl p-4 mb-8 flex justify-between items-center">
         <div className="flex items-center gap-3">
            <AlertTriangle className="text-glazzarto-primary" size={20} />
            <div>
               <h4 className="font-bold text-glazzarto-dark">Auto Stock Alerts</h4>
               <p className="text-xs text-glazzarto-gray">Get notified when stock falls below threshold</p>
            </div>
         </div>
         <div className="w-12 h-6 bg-glazzarto-primary rounded-full relative cursor-pointer">
            <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm"></div>
         </div>
      </div>

      {/* Inventory List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
         <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="font-bold text-glazzarto-dark">Stock Overview</h3>
         </div>
         <div className="divide-y divide-gray-100">
            {inventoryItems.map(item => (
               <div key={item.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50 transition">
                  <div className="flex-1">
                     <h4 className="font-bold text-glazzarto-dark text-lg">{item.name}</h4>
                     <div className="w-full bg-gray-200 h-2.5 rounded-full mt-3 overflow-hidden">
                        <div 
                           className={`h-full rounded-full ${item.stock === 0 ? 'bg-red-500' : item.stock < item.min ? 'bg-yellow-500' : 'bg-glazzarto-primary'}`} 
                           style={{ width: `${Math.min((item.stock / 30) * 100, 100)}%` }}
                        ></div>
                     </div>
                  </div>
                  
                  <div className="flex items-center gap-8 md:justify-end flex-1">
                     <div className="text-right">
                        <span className={`font-bold text-lg ${item.stock < item.min ? 'text-red-500' : 'text-glazzarto-primary'}`}>
                           {item.stock}/{item.min}
                        </span>
                     </div>
                     <div className="text-right">
                        <span className="text-xs text-gray-400 block">Last Updated</span>
                        <span className="text-sm font-medium text-gray-600">{item.lastUpdated}</span>
                     </div>
                     <button className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition">
                        <RefreshCw size={20} />
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default InventoryPage;