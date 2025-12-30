import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Star, Settings, LogOut, Bell, Award } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, path, active }) => (
  <Link to={path}>
    <div className={`flex items-center space-x-3 px-4 py-3 rounded-lg cursor-pointer transition mb-1
      ${active ? 'bg-emerald-50 text-teal-700 font-semibold' : 'text-gray-500 hover:bg-gray-50'}`}>
      <Icon size={20} />
      <span>{label}</span>
    </div>
  </Link>
);

export const DashboardLayout = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-gray-100 h-20 flex items-center">
          <div className="text-2xl font-bold text-teal-900 tracking-tight">Glazzarto</div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/dashboard" active={isActive('/dashboard')} />
          <SidebarItem icon={Package} label="Products" path="/dashboard/products" active={isActive('/dashboard/products')} />
          <SidebarItem icon={ShoppingCart} label="Orders" path="/dashboard/orders" active={isActive('/dashboard/orders')} />
          <SidebarItem icon={Star} label="Reviews" path="/dashboard/reviews" active={isActive('/dashboard/reviews')} />
          <SidebarItem icon={Award} label="Rewards" path="/dashboard/rewards" active={isActive('/dashboard/rewards')} />
          
          <div className="pt-6 pb-2 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Settings</div>
          <SidebarItem icon={Settings} label="Profile" path="/dashboard/profile" active={isActive('/dashboard/profile')} />
        </div>

        <div className="p-4 border-t border-gray-100">
           <Link to="/login" className="flex items-center space-x-3 px-4 py-3 text-red-500 cursor-pointer hover:bg-red-50 rounded-lg transition">
             <LogOut size={20} />
             <span>Sign Out</span>
           </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col ml-64 min-h-screen">
        
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-20">
           <h2 className="text-lg font-semibold text-gray-800">Welcome back, CrystalWare</h2>
           <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-teal-600 relative rounded-full hover:bg-gray-100 transition">
                 <Bell size={20} />
                 <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                 <div className="text-right hidden md:block">
                    <div className="text-sm font-bold text-gray-800">CrystalWare Studio</div>
                    <div className="text-xs text-emerald-600">Silver Vendor</div>
                 </div>
                 <div className="w-10 h-10 rounded-full bg-teal-100 border-2 border-white shadow-sm flex items-center justify-center text-teal-700 font-bold">
                    CW
                 </div>
              </div>
           </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50/50">
           <Outlet />
        </div>
      </main>
    </div>
  );
};