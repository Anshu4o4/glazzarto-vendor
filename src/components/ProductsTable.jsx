import React from 'react';
import { MoreHorizontal, Edit, Trash2, Plus, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductsTable = () => {
  const navigate = useNavigate(); 

  // Use Unsplash images for thumbnails so they work instantly
  const products = [
    { id: 1, name: "Frosted Glass Vase", category: "Decor", price: 1245, stock: 24, status: "Live", img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=100&h=100&fit=crop" },
    { id: 2, name: "Crystal Wine Set", category: "Drinkware", price: 2800, stock: 0, status: "Out of Stock", img: "https://images.unsplash.com/photo-1590596956247-418f47055c65?w=100&h=100&fit=crop" },
    { id: 3, name: "Glass Pendant Lamp", category: "Lighting", price: 3400, stock: 12, status: "Live", img: "https://images.unsplash.com/photo-1513506003011-3b3215099b86?w=100&h=100&fit=crop" },
    { id: 4, name: "Mosaic Candle Holder", category: "Decor", price: 850, stock: 5, status: "Draft", img: "https://images.unsplash.com/photo-1605304603685-610eb06497f3?w=100&h=100&fit=crop" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Products</h1>
          <p className="text-gray-500">Manage your product catalog and inventory</p>
        </div>
        <button 
          onClick={() => navigate('/dashboard/add-product')}
          className="bg-[#0F5B55] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-[#0b4641] transition shadow-lg shadow-[#0F5B55]/20"
        >
          <Plus size={20} /> Add New Product
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
         <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
               type="text" 
               placeholder="Search products..." 
               className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F5B55] text-sm"
            />
         </div>
         <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50 bg-white">
            <Filter size={18} /> Filters
         </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Product</th>
              <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
              <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
              <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Stock</th>
              <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 transition group cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                <td className="p-5">
                   <div className="flex items-center gap-4">
                      <img src={product.img} alt={product.name} className="w-12 h-12 rounded-lg object-cover shadow-sm border border-gray-200" />
                      <span className="font-bold text-gray-800 text-sm">{product.name}</span>
                   </div>
                </td>
                <td className="p-5 text-sm text-gray-600 font-medium">{product.category}</td>
                <td className="p-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border 
                    ${product.status === 'Live' ? 'bg-green-50 text-green-700 border-green-200' : 
                      product.status === 'Out of Stock' ? 'bg-red-50 text-red-700 border-red-200' : 
                      'bg-gray-100 text-gray-600 border-gray-200'}`}>
                    {product.status}
                  </span>
                </td>
                <td className="p-5 font-bold text-gray-800">₹{product.price}</td>
                <td className="p-5 text-sm text-gray-600">{product.stock} units</td>
                <td className="p-5 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition duration-200">
                    <button className="p-2 text-gray-400 hover:text-[#0F5B55] hover:bg-[#E0F2F1] rounded-lg transition"><Edit size={18} /></button>
                    <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsTable;