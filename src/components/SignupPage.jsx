import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, Store } from 'lucide-react';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    businessName: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    
    localStorage.setItem('glazzarto_user', JSON.stringify(formData));
    
  
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Animated Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl p-8 rounded-2xl w-full max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2 font-serif">Join Glazzarto</h2>
          <p className="text-teal-100 text-sm">Start your journey as a verified glass vendor.</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-teal-100 text-xs font-bold uppercase mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-teal-300" size={18} />
              <input 
                name="name" required onChange={handleChange}
                className="w-full bg-black/20 border border-teal-500/30 rounded-lg py-3 pl-10 pr-4 text-white placeholder-teal-300/30 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-teal-100 text-xs font-bold uppercase mb-2">Business Name</label>
            <div className="relative">
              <Store className="absolute left-3 top-3 text-teal-300" size={18} />
              <input 
                name="businessName" required onChange={handleChange}
                className="w-full bg-black/20 border border-teal-500/30 rounded-lg py-3 pl-10 pr-4 text-white placeholder-teal-300/30 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                placeholder="Crystal Studio"
              />
            </div>
          </div>

          <div>
            <label className="block text-teal-100 text-xs font-bold uppercase mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-teal-300" size={18} />
              <input 
                name="email" type="email" required onChange={handleChange}
                className="w-full bg-black/20 border border-teal-500/30 rounded-lg py-3 pl-10 pr-4 text-white placeholder-teal-300/30 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                placeholder="you@company.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-teal-100 text-xs font-bold uppercase mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-teal-300" size={18} />
              <input 
                name="password" type="password" required onChange={handleChange}
                className="w-full bg-black/20 border border-teal-500/30 rounded-lg py-3 pl-10 pr-4 text-white placeholder-teal-300/30 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-3 rounded-lg mt-6 hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-[1.02] transition-all flex items-center justify-center group"
          >
            Create Account <ArrowRight className="ml-2 group-hover:translate-x-1 transition" size={20} />
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-teal-200/70">Already have an account? </span>
          <Link to="/login" className="text-white font-bold hover:underline">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;