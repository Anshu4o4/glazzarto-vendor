import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });

  const handleSignup = (e) => {
    e.preventDefault();
    // Navigate to dashboard or onboarding wizard
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex h-screen font-sans">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#0F5B55]">
        <img 
          src="https://images.unsplash.com/photo-1535961652354-923cb08225a7?q=80&w=2074&auto=format&fit=crop" 
          alt="Signup Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
        />
        <div className="relative z-10 p-16 flex flex-col justify-between h-full text-white">
          <Link to="/" className="font-serif text-4xl font-bold tracking-tight text-white no-underline">Glazzarto</Link>
          <div>
            <h2 className="font-serif text-5xl font-bold mb-6 leading-tight">Join the community of top-tier artisans.</h2>
            <p className="text-lg text-[#CCFBF1]">Start selling your unique glass creations to a verified global audience today.</p>
          </div>
          <div className="flex gap-2">
             <div className="h-1 w-12 bg-white rounded-full"></div>
             <div className="h-1 w-12 bg-white/30 rounded-full"></div>
             <div className="h-1 w-12 bg-white/30 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white overflow-y-auto">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="font-serif text-4xl font-bold text-[#111827] mb-2">Create Account</h2>
            <p className="text-[#4B5563]">Become a vendor in less than 2 minutes.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#111827] mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input 
                  type="text" 
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#0F5B55] focus:ring-2 focus:ring-[#0F5B55]/20 outline-none transition"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111827] mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input 
                  type="email" 
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#0F5B55] focus:ring-2 focus:ring-[#0F5B55]/20 outline-none transition"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111827] mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input 
                  type="tel" 
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#0F5B55] focus:ring-2 focus:ring-[#0F5B55]/20 outline-none transition"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111827] mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input 
                  type="password" 
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#0F5B55] focus:ring-2 focus:ring-[#0F5B55]/20 outline-none transition"
                  placeholder="Create a strong password"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#0F5B55] text-white font-bold py-3.5 rounded-xl hover:bg-[#0d4e49] transition shadow-lg flex items-center justify-center gap-2 group mt-4"
            >
              Create Account <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
            </button>
          </form>

          <p className="text-center text-sm text-[#4B5563]">
            Already have an account? 
            <Link to="/login" className="font-bold text-[#0F5B55] hover:underline ml-1">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;