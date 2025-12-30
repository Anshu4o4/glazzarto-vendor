import React from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Package, DollarSign, Clock, Users } from 'lucide-react';

const DashboardHome = () => {
  // Mock Data for the Chart
  const salesData = [
    { month: 'Jan', value: 40 },
    { month: 'Feb', value: 65 },
    { month: 'Mar', value: 45 },
    { month: 'Apr', value: 90 },
    { month: 'May', value: 80 },
    { month: 'Jun', value: 100 },
  ];

  const recentOrders = [
     { id: '#1234', item: 'Frosted Glass Vase', amount: '₹2,400', status: 'New' },
     { id: '#1233', item: 'Crystal Wine Set', amount: '₹1,290', status: 'Shipped' },
     { id: '#1232', item: 'Glass Pendant Lamp', amount: '₹3,400', status: 'Delivered' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back, here is what’s happening with your store today.</p>
      </div>

      {/* --- STATS CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
         {/* Card 1 */}
         <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
               <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Total Products</p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-1">45</h3>
               </div>
               <div className="p-2 bg-teal-50 rounded-lg text-teal-600">
                  <Package size={20} />
               </div>
            </div>
            <div className="flex items-center text-xs text-emerald-600 font-bold">
               <ArrowUpRight size={14} className="mr-1" /> +12% from last month
            </div>
         </div>

         {/* Card 2 */}
         <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
               <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Gross Revenue</p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-1">₹1.2L</h3>
               </div>
               <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <DollarSign size={20} />
               </div>
            </div>
            <div className="flex items-center text-xs text-emerald-600 font-bold">
               <ArrowUpRight size={14} className="mr-1" /> +8% from last month
            </div>
         </div>

         {/* Card 3 */}
         <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
               <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Pending Orders</p>
                  <h3 className="text-3xl font-bold text-orange-500 mt-1">12</h3>
               </div>
               <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
                  <Clock size={20} />
               </div>
            </div>
            <div className="flex items-center text-xs text-red-500 font-bold">
               <ArrowDownRight size={14} className="mr-1" /> -2% from last month
            </div>
         </div>

         {/* Card 4 */}
         <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
               <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Profile Views</p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-1">1.4k</h3>
               </div>
               <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                  <Users size={20} />
               </div>
            </div>
            <div className="flex items-center text-xs text-emerald-600 font-bold">
               <ArrowUpRight size={14} className="mr-1" /> +18% from last month
            </div>
         </div>
      </div>

      {/* --- CHARTS & TABLES --- */}
      <div className="grid md:grid-cols-3 gap-8">
         
         {/* Chart Area */}
         <div className="md:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-gray-800">Sales Overview</h3>
               <button className="text-xs text-teal-600 font-bold border border-teal-100 px-3 py-1 rounded-full hover:bg-teal-50">Last 6 Months</button>
            </div>
            
            {/* CSS Bar Chart */}
            <div className="h-64 flex items-end justify-between px-4 pb-4 border-b border-gray-100 relative">
               {/* Grid lines background (visual only) */}
               <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                  <div className="w-full h-px bg-gray-500"></div>
                  <div className="w-full h-px bg-gray-500"></div>
                  <div className="w-full h-px bg-gray-500"></div>
                  <div className="w-full h-px bg-gray-500"></div>
                  <div className="w-full h-px bg-gray-500"></div>
               </div>

               {/* Bars */}
               {salesData.map((data, index) => (
                  <div key={index} className="flex flex-col items-center group cursor-pointer w-full mx-2">
                     <div className="relative w-full">
                        {/* Tooltip */}
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition">
                           {data.value}%
                        </div>
                        {/* The Bar */}
                        <div 
                           className="w-full bg-teal-900 rounded-t-sm hover:bg-emerald-500 transition-all duration-300" 
                           style={{ height: `${data.value * 2}px` }} 
                        ></div>
                     </div>
                     <span className="text-xs text-gray-400 mt-2 font-medium">{data.month}</span>
                  </div>
               ))}
            </div>
         </div>

         {/* Recent Orders Small Table */}
         <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-6">Recent Orders</h3>
            <div className="space-y-4">
               {recentOrders.map((order, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-gray-50 last:border-0 pb-4 last:pb-0">
                     <div>
                        <div className="font-bold text-sm text-gray-800">{order.id}</div>
                        <div className="text-xs text-gray-500">{order.item}</div>
                     </div>
                     <div className="text-right">
                        <div className="font-bold text-sm text-gray-800">{order.amount}</div>
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full 
                           ${order.status === 'New' ? 'bg-blue-100 text-blue-600' : 
                             order.status === 'Shipped' ? 'bg-purple-100 text-purple-600' : 
                             'bg-green-100 text-green-600'}`}>
                           {order.status}
                        </span>
                     </div>
                  </div>
               ))}
            </div>
            <button className="w-full mt-6 text-sm text-teal-700 font-bold border border-teal-200 py-2 rounded-lg hover:bg-teal-50 transition">
               View All Orders
            </button>
         </div>

      </div>
    </div>
  );
};

export default DashboardHome;