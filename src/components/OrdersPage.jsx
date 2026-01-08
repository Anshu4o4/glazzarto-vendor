import React from 'react';
import { Printer, Filter, Search, MoreHorizontal } from 'lucide-react';

const OrdersPage = () => {
  const orders = [
    { id: '#1234', customer: "John Doe", date: "Dec 25, 2024", total: "₹1,799", status: "New", items: 2 },
    { id: '#1233', customer: "Sarah Miller", date: "Dec 24, 2024", total: "₹2,450", status: "Packed", items: 1 },
    { id: '#1232', customer: "Mike Ross", date: "Dec 24, 2024", total: "₹850", status: "Shipped", items: 3 },
    { id: '#1231', customer: "Emma Wilson", date: "Dec 23, 2024", total: "₹3,200", status: "Delivered", items: 4 },
    { id: '#1230', customer: "Robert Brown", date: "Dec 20, 2024", total: "₹1,200", status: "Cancelled", items: 1 },
  ];

  const getStatusStyle = (status) => {
    switch(status) {
      case 'New': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Packed': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Shipped': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Delivered': return 'bg-green-50 text-green-700 border-green-200';
      case 'Cancelled': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
          <p className="text-gray-500">Track and manage your customer orders</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 bg-white font-medium transition">
            <Printer size={18} /> Export
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-[#0F5B55] text-white rounded-xl hover:bg-[#0b4641] font-bold shadow-lg shadow-[#0F5B55]/20 transition">
            <Filter size={18} /> Filter
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6">
        <div className="relative">
           <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
           <input 
             type="text" 
             placeholder="Search by order ID, customer or product..." 
             className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-50 border-none focus:ring-2 focus:ring-[#0F5B55] outline-none"
           />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Order ID', 'Customer', 'Date', 'Items', 'Total', 'Status', 'Action'].map((h) => (
                <th key={h} className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition cursor-pointer">
                <td className="p-5 font-bold text-[#0F5B55]">{order.id}</td>
                <td className="p-5 font-medium text-gray-800">{order.customer}</td>
                <td className="p-5 text-gray-500 text-sm">{order.date}</td>
                <td className="p-5 text-gray-600">{order.items} items</td>
                <td className="p-5 font-bold text-gray-800">{order.total}</td>
                <td className="p-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-5">
                   <button className="p-2 hover:bg-gray-200 rounded-full text-gray-400 hover:text-[#0F5B55] transition">
                      <MoreHorizontal size={20} />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;