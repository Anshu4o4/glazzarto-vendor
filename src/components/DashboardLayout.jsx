import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Star, Settings, LogOut, Bell, Award, ChevronDown } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, path, active }) => (
  <Link to={path}>
    <div className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 mb-1 group
      ${active 
        ? 'bg-[#E0F2F1] text-[#0F5B55] font-bold shadow-sm' 
        : 'text-gray-500 hover:bg-gray-50 hover:text-[#0F5B55]'}`}>
      <Icon size={20} strokeWidth={active ? 2.5 : 2} className="transition-colors" />
      <span>{label}</span>
    </div>
  </Link>
);

export const DashboardLayout = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-[#111827]">
      
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-200 flex flex-col fixed h-full z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="p-8 h-24 flex items-center">
          <Link to="/" className="text-3xl font-serif font-bold text-[#0F5B55] tracking-tight">Glazzarto</Link>
        </div>

        <div className="flex-1 px-4 py-6 overflow-y-auto space-y-1">
          <div className="px-4 pb-2 text-xs font-bold text-gray-400 uppercase tracking-widest">Main Menu</div>
          <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/dashboard" active={isActive('/dashboard')} />
          <SidebarItem icon={Package} label="Products" path="/dashboard/products" active={isActive('/dashboard/products')} />
          <SidebarItem icon={ShoppingCart} label="Orders" path="/dashboard/orders" active={isActive('/dashboard/orders')} />
          <SidebarItem icon={Award} label="Rewards" path="/dashboard/rewards" active={isActive('/dashboard/rewards')} />
          <SidebarItem icon={Star} label="Reviews" path="/dashboard/reviews" active={isActive('/dashboard/reviews')} />
          
          <div className="pt-8 pb-2 px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Management</div>
          <SidebarItem icon={Settings} label="Profile & Settings" path="/dashboard/profile" active={isActive('/dashboard/profile')} />
        </div>

        <div className="p-4 border-t border-gray-100">
           <Link to="/login" className="flex items-center space-x-3 px-4 py-3 text-red-500 cursor-pointer hover:bg-red-50 rounded-xl transition font-medium">
             <LogOut size={20} />
             <span>Sign Out</span>
           </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col ml-72 min-h-screen">
        
        {/* Top Header */}
        <header className="h-24 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-10 sticky top-0 z-10">
           <div>
             <h2 className="text-xl font-bold text-gray-800">Welcome back, CrystalWare 👋</h2>
             <p className="text-sm text-gray-500">Here is what’s happening with your store today.</p>
           </div>

           <div className="flex items-center gap-6">
              <button className="p-2.5 text-gray-400 hover:text-[#0F5B55] relative rounded-full hover:bg-[#E0F2F1] transition">
                 <Bell size={22} />
                 <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              
              <div className="flex items-center gap-3 pl-6 border-l border-gray-200 cursor-pointer group">
                 <div className="text-right hidden md:block">
                    <div className="text-sm font-bold text-gray-800 group-hover:text-[#0F5B55] transition">CrystalWare Studio</div>
                    <div className="text-xs font-bold text-[#0F5B55] bg-[#E0F2F1] px-2 py-0.5 rounded-full inline-block">Gold Vendor</div>
                 </div>
                 <div className="w-11 h-11 rounded-full bg-[#0F5B55] text-white flex items-center justify-center font-bold text-lg shadow-md ring-4 ring-gray-50">
                   CW
                 </div>
                 <ChevronDown size={16} className="text-gray-400" />
              </div>
           </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 p-10 overflow-y-auto">
           <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;