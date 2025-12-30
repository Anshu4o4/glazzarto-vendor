import React from 'react';
import { MoreVertical, Edit, Trash2, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductsTable = () => {
  const navigate = useNavigate(); 

  const products = [
    { id: 1, name: "Frosted Glass Vase", category: "Decor", price: 1245, stock: 24, status: "Live", img: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=100&h=100&fit=crop" },
    { id: 2, name: "Crystal Wine Set", category: "Drinkware", price: 2800, stock: 0, status: "Out of Stock", img: "https://images.unsplash.com/photo-1590596956247-418f47055c65?w=100&h=100&fit=crop" },
    { id: 3, name: "Glass Pendant Lamp", category: "Lighting", price: 3400, stock: 12, status: "Live", img: "https://images.unsplash.com/photo-1513506003011-3b3215099b86?w=100&h=100&fit=crop" },
    { id: 4, name: "Mosaic Candle Holder", category: "Decor", price: 850, stock: 5, status: "Draft", img: "https://images.unsplash.com/photo-1605304603685-610eb06497f3?w=100&h=100&fit=crop" },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Products</h1>
          <p className="text-gray-500">Manage your product catalog</p>
        </div>
        <button 
          onClick={() => navigate('/dashboard/add-product')}
          className="bg-teal-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-teal-800 transition"
        >
          <Plus size={18} /> Add New Product
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Product</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Category</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Price</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Stock</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 transition group cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                <td className="p-4 flex items-center gap-4">
                  <img src={product.img} alt={product.name} className="w-12 h-12 rounded-lg object-cover shadow-sm border border-gray-200" />
                  <span className="font-medium text-gray-800">{product.name}</span>
                </td>
                <td className="p-4 text-gray-600">{product.category}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium 
                    ${product.status === 'Live' ? 'bg-green-100 text-green-700' : 
                      product.status === 'Out of Stock' ? 'bg-red-100 text-red-700' : 
                      'bg-gray-100 text-gray-700'}`}>
                    {product.status}
                  </span>
                </td>
                <td className="p-4 font-medium text-gray-800">₹{product.price}</td>
                <td className="p-4 text-gray-600">{product.stock} units</td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition">
                    <button className="p-2 text-gray-400 hover:text-teal-600"><Edit size={18} /></button>
                    <button className="p-2 text-gray-400 hover:text-red-500"><Trash2 size={18} /></button>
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