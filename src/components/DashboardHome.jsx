import React from 'react';
import { ArrowUpRight, ArrowDownRight, Package, DollarSign, Clock, Users } from 'lucide-react';

const DashboardHome = () => {
  // Mock Data
  const salesData = [
    { month: 'Jan', value: 40 },
    { month: 'Feb', value: 65 },
    { month: 'Mar', value: 45 },
    { month: 'Apr', value: 90 },
    { month: 'May', value: 80 },
    { month: 'Jun', value: 100 },
  ];

  const recentOrders = [
     { id: '#ORD-7721', item: 'Frosted Glass Vase', customer: 'John Doe', amount: '₹2,400', status: 'New' },
     { id: '#ORD-7720', item: 'Crystal Wine Set', customer: 'Sarah Miller', amount: '₹1,290', status: 'Shipped' },
     { id: '#ORD-7719', item: 'Glass Pendant Lamp', customer: 'Mike Ross', amount: '₹3,400', status: 'Delivered' },
     { id: '#ORD-7718', item: 'Mosaic Candle Holder', customer: 'Emma Wilson', amount: '₹850', status: 'Pending' },
  ];

  const StatCard = ({ title, value, icon: Icon, trend, trendValue, colorClass, bgClass }) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between h-40">
        <div className="flex justify-between items-start">
           <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{title}</p>
              <h3 className="text-3xl font-bold text-[#111827] mt-2">{value}</h3>
           </div>
           <div className={`p-3 rounded-xl ${bgClass} ${colorClass}`}>
              <Icon size={22} />
           </div>
        </div>
        <div className={`flex items-center text-sm font-bold ${trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
           {trend === 'up' ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
           {trendValue} <span className="text-gray-400 font-normal ml-1">vs last month</span>
        </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      
      {/* --- STATS CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
         <StatCard 
            title="Total Products" 
            value="45" 
            icon={Package} 
            trend="up" 
            trendValue="12%" 
            colorClass="text-[#0F5B55]" 
            bgClass="bg-[#E0F2F1]" 
         />
         <StatCard 
            title="Total Revenue" 
            value="₹1.2L" 
            icon={DollarSign} 
            trend="up" 
            trendValue="8%" 
            colorClass="text-blue-600" 
            bgClass="bg-blue-50" 
         />
         <StatCard 
            title="Pending Orders" 
            value="12" 
            icon={Clock} 
            trend="down" 
            trendValue="2%" 
            colorClass="text-orange-500" 
            bgClass="bg-orange-50" 
         />
         <StatCard 
            title="Profile Views" 
            value="1.4k" 
            icon={Users} 
            trend="up" 
            trendValue="18%" 
            colorClass="text-purple-600" 
            bgClass="bg-purple-50" 
         />
      </div>

      {/* --- CHARTS & TABLES --- */}
      <div className="grid lg:grid-cols-3 gap-8">
         
         {/* Chart Area */}
         <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-10">
               <div>
                  <h3 className="font-bold text-xl text-gray-800">Sales Overview</h3>
                  <p className="text-sm text-gray-400">Monthly revenue performance</p>
               </div>
               <select className="text-sm font-bold text-gray-600 border border-gray-200 px-4 py-2 rounded-lg bg-gray-50 outline-none">
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
               </select>
            </div>
            
            {/* CSS Bar Chart */}
            <div className="h-72 flex items-end justify-between px-4 pb-0 relative">
               {/* Grid Background */}
               <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-5 px-4">
                  {[...Array(5)].map((_, i) => <div key={i} className="w-full h-px bg-gray-900"></div>)}
               </div>

               {salesData.map((data, index) => (
                  <div key={index} className="flex flex-col items-center group cursor-pointer w-full mx-2 relative z-10">
                      <div className="relative w-full flex justify-end flex-col items-center h-full">
                         {/* Tooltip */}
                         <div className="opacity-0 group-hover:opacity-100 absolute -top-10 bg-[#111827] text-white text-xs font-bold py-1.5 px-3 rounded-lg shadow-lg transition-all duration-200 mb-2 transform translate-y-2 group-hover:translate-y-0">
                            {data.value}%
                         </div>
                         {/* The Bar */}
                         <div 
                            className="w-full max-w-[40px] bg-[#0F5B55] rounded-t-lg opacity-80 group-hover:opacity-100 group-hover:bg-[#2DD4BF] transition-all duration-300" 
                            style={{ height: `${data.value}%` }} 
                         ></div>
                      </div>
                      <span className="text-xs font-bold text-gray-400 mt-4">{data.month}</span>
                  </div>
               ))}
            </div>
         </div>

         {/* Recent Orders List */}
         <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
            <h3 className="font-bold text-xl text-gray-800 mb-6">Recent Orders</h3>
            <div className="space-y-6 flex-1">
               {recentOrders.map((order, i) => (
                  <div key={i} className="flex justify-between items-center group cursor-pointer">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#E0F2F1] group-hover:text-[#0F5B55] transition">
                           <Package size={18} />
                        </div>
                        <div>
                           <div className="font-bold text-sm text-gray-800">{order.item}</div>
                           <div className="text-xs text-gray-400 font-medium">{order.customer}</div>
                        </div>
                     </div>
                     <div className="text-right">
                        <div className="font-bold text-sm text-gray-800">{order.amount}</div>
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full inline-block mt-1
                           ${order.status === 'New' ? 'bg-blue-100 text-blue-600' : 
                             order.status === 'Shipped' ? 'bg-purple-100 text-purple-600' : 
                             order.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                             'bg-green-100 text-green-600'}`}>
                           {order.status}
                        </span>
                     </div>
                  </div>
               ))}
            </div>
            <button className="w-full mt-8 text-sm text-[#0F5B55] font-bold border border-[#0F5B55]/30 py-3 rounded-xl hover:bg-[#E0F2F1] transition">
               View All Orders
            </button>
         </div>

      </div>
    </div>
  );
};

export default DashboardHome;