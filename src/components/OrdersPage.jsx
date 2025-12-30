import React from 'react';
import { Eye, Printer, Filter, Search, MoreHorizontal } from 'lucide-react';

const OrdersPage = () => {
  const orders = [
    { id: '#1234', customer: "John Doe", date: "Dec 25, 2024", total: "₹1,799", status: "New", items: 2 },
    { id: '#1233', customer: "Sarah Miller", date: "Dec 24, 2024", total: "₹2,450", status: "Packed", items: 1 },
    { id: '#1232', customer: "Mike Ross", date: "Dec 24, 2024", total: "₹850", status: "Shipped", items: 3 },
    { id: '#1231', customer: "Emma Wilson", date: "Dec 23, 2024", total: "₹3,200", status: "Delivered", items: 4 },
    { id: '#1230', customer: "Robert Brown", date: "Dec 20, 2024", total: "₹1,200", status: "Cancelled", items: 1 },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'New': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Packed': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Shipped': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
      case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
          <p className="text-gray-500">Track and manage your customer orders</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 bg-white">
            <Printer size={18} /> Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-900 text-white rounded-lg hover:bg-teal-800">
            <Filter size={18} /> Filter
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input 
          type="text" 
          placeholder="Search by order ID, customer or product..." 
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Order ID</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Customer</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Date</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Items</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Total</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Status</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition cursor-pointer">
                <td className="p-4 font-bold text-teal-700">{order.id}</td>
                <td className="p-4">
                  <div className="font-medium text-gray-800">{order.customer}</div>
                </td>
                <td className="p-4 text-gray-500 text-sm">{order.date}</td>
                <td className="p-4 text-gray-600">{order.items} items</td>
                <td className="p-4 font-bold text-gray-800">{order.total}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                   <button className="p-2 hover:bg-gray-200 rounded-full text-gray-500">
                      <MoreHorizontal size={18} />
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