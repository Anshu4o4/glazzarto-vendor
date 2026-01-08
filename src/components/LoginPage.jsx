import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Mock login logic
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex h-screen font-sans">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#0F5B55]">
        <img 
          src="https://images.unsplash.com/photo-1513519245088-d54c7b379033?q=80&w=2070&auto=format&fit=crop" 
          alt="Login Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 p-16 flex flex-col justify-between h-full text-white">
          <h1 className="font-serif text-4xl font-bold tracking-tight">Glazzarto</h1>
          <div>
            <h2 className="font-serif text-5xl font-bold mb-6 leading-tight">Welcome back to your workspace.</h2>
            <p className="text-lg text-[#CCFBF1]">Manage your products, track orders, and connect with buyers all in one place.</p>
          </div>
          <div className="text-sm text-[#CCFBF1]/60">© 2025 Glazzarto Inc.</div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="font-serif text-4xl font-bold text-[#111827] mb-2">Sign In</h2>
            <p className="text-[#4B5563]">Enter your details to access your dashboard.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-[#111827] mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#0F5B55] focus:ring-2 focus:ring-[#0F5B55]/20 outline-none transition"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111827] mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#0F5B55] focus:ring-2 focus:ring-[#0F5B55]/20 outline-none transition"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm text-[#4B5563]">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#0F5B55] focus:ring-[#0F5B55]" />
                <span className="ml-2">Remember me</span>
              </label>
              <a href="#" className="text-sm font-semibold text-[#0F5B55] hover:underline">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#0F5B55] text-white font-bold py-3.5 rounded-xl hover:bg-[#0d4e49] transition shadow-lg flex items-center justify-center gap-2 group"
            >
              Sign In <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
            </button>
          </form>

          <p className="text-center text-sm text-[#4B5563]">
            Don't have an account? 
            <Link to="/signup" className="font-bold text-[#0F5B55] hover:underline ml-1">Create one now</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;