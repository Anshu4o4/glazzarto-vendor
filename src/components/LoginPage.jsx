import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Basic Mock Authentication
    if (email === "vendor@glazzarto.com" && password === "123456") {
      navigate('/dashboard');
    } else {
      setError("Invalid credentials. Try vendor@glazzarto.com / 123456");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 to-teal-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-2xl w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Vendor Login</h2>
          <p className="text-teal-100 text-sm">Welcome back to Glazzarto</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-teal-100 text-sm font-medium mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-teal-300" size={20} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-teal-950/30 border border-teal-500/30 rounded-lg py-3 pl-10 pr-4 text-white placeholder-teal-300/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="name@company.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-teal-100 text-sm font-medium mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-teal-300" size={20} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-teal-950/30 border border-teal-500/30 rounded-lg py-3 pl-10 pr-4 text-white placeholder-teal-300/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && <p className="text-red-300 text-sm text-center">{error}</p>}

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:from-emerald-400 hover:to-teal-400 transition flex items-center justify-center group"
          >
            Sign In <ArrowRight className="ml-2 group-hover:translate-x-1 transition" size={20} />
          </button>
        </form>

        <div className="mt-6 text-center">
          <a href="#" className="text-sm text-teal-200 hover:text-white transition">Forgot Password?</a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;