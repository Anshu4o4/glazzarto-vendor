import React, { useState } from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const navigate = useNavigate();
  
  // Mock Cart Data
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Frosted Glass Vase", price: 1245, quantity: 2, img: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=200&fit=crop" },
    { id: 4, name: "Murano Style Lamp", price: 3400, quantity: 1, img: "https://images.unsplash.com/photo-1513506003011-3b3215099b86?w=200&fit=crop" }
  ]);

  const updateQuantity = (id, change) => {
    setCartItems(items => items.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = 150;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-12 rounded-3xl text-center shadow-sm border border-gray-100 max-w-lg w-full">
           <div className="w-20 h-20 bg-[#F0FDFA] text-[#0F5B55] rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={40} />
           </div>
           <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
           <p className="text-gray-500 mb-8">Looks like you haven't added any glass masterpieces yet.</p>
           <button onClick={() => navigate('/shop')} className="bg-[#0F5B55] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#0b4641] transition w-full">
              Start Shopping
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-serif font-bold text-[#111827] mb-8">Shopping Cart ({cartItems.length})</h1>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-6 items-center">
                 <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 border border-gray-100">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                 </div>
                 
                 <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                       <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                       <span className="font-bold text-[#0F5B55]">₹{item.price * item.quantity}</span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">Unit Price: ₹{item.price}</p>
                    
                    <div className="flex justify-between items-center">
                       <div className="flex items-center border border-gray-200 rounded-lg">
                          <button onClick={() => updateQuantity(item.id, -1)} className="p-2 hover:bg-gray-50 text-gray-500 transition"><Minus size={16} /></button>
                          <span className="px-4 font-semibold text-gray-700">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="p-2 hover:bg-gray-50 text-gray-500 transition"><Plus size={16} /></button>
                       </div>
                       <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 transition p-2 hover:bg-red-50 rounded-lg">
                          <Trash2 size={20} />
                       </button>
                    </div>
                 </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
             <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-bold text-xl text-gray-900 mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6 pb-6 border-b border-gray-100">
                   <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                   </div>
                   <div className="flex justify-between text-gray-600">
                      <span>Shipping Estimate</span>
                      <span>₹{shipping}</span>
                   </div>
                   <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Discount</span>
                      <span>-₹0</span>
                   </div>
                </div>

                <div className="flex justify-between items-end mb-8">
                   <span className="text-gray-900 font-bold text-lg">Total</span>
                   <span className="text-[#0F5B55] font-bold text-3xl">₹{total}</span>
                </div>

                <button className="w-full bg-[#0F5B55] text-white py-4 rounded-xl font-bold hover:bg-[#0b4641] transition shadow-lg flex items-center justify-center gap-2 group">
                   Checkout <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
                </button>
                
                <p className="text-center text-gray-400 text-xs mt-4">
                   Secure Checkout powered by Stripe
                </p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartPage;