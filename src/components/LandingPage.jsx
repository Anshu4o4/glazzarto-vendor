import React from 'react';
import { Package, Users, ShieldCheck, Award, TrendingUp } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';


const heroBgUrl = "https://images.unsplash.com/photo-1565626424178-c6999a078e38?q=80&w=2070&auto=format&fit=crop"; 

import muranoLamp from '../assets/MuranoStyleLamp.jpg';      
import terrarium from '../assets/GeometricTerrarium.jpg';     
import frostedVase from '../assets/FrostedGlassVase.jpg';    
import img3 from '../assets/img3.jpg';  

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-6 absolute top-0 w-full z-50">
      <Link to="/" className="text-2xl font-bold text-white tracking-tighter font-serif">Glazzarto</Link>
      
      <div className="hidden md:flex space-x-8 text-white/90 font-medium text-sm backdrop-blur-md bg-white/10 px-6 py-2 rounded-full border border-white/20">
        <Link to="/shop" className="hover:text-emerald-300 transition">Products</Link>
        <Link to="/categories" className="hover:text-emerald-300 transition">Categories</Link>
        <Link to="/vendors-list" className="hover:text-emerald-300 transition">Vendors</Link>
        <Link to="/contact" className="hover:text-emerald-300 transition">Contact</Link>
      </div>

      <div className="flex items-center space-x-4">
        <Link to="/login" className="text-white font-medium hover:text-emerald-300 transition text-sm">
            Sign In
        </Link>
        <Link to="/signup" className="bg-white text-teal-900 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-emerald-50 shadow-lg transition transform hover:-translate-y-0.5">
          Join Now
        </Link>
      </div>
    </nav>
  );
};

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      
      {/* --- HERO BACKGROUND IMAGE --- */}
      <div className="absolute inset-0 z-0">
        <img 
          src={img3} 
          alt="" 
          className="w-full h-full object-cover"
        />
        {/* Dark Teal Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/95 via-teal-900/80 to-teal-900/40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center relative z-10 w-full">
        {/* Left Text Content */}
        <div className="animate-slide-up text-white">
          <div className="inline-block bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-4 py-1 mb-6">
             <span className="uppercase tracking-widest text-emerald-200 text-xs font-bold">Vendor Hub 2.0</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-serif font-bold leading-tight mb-6 drop-shadow-lg">
            Sell Smarter. <br /> Get Recognized.
          </h1>
          <p className="text-emerald-50 text-lg mb-10 max-w-md leading-relaxed font-light opacity-90">
            Join Glazzarto and grow your glass business with verified buyers.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => navigate('/signup')} className="bg-white text-teal-900 px-8 py-4 rounded-xl font-bold hover:bg-emerald-50 transition shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 duration-300">
              Become a Vendor
            </button>
            <button onClick={() => navigate('/dashboard')} className="backdrop-blur-lg bg-white/10 text-white border border-white/40 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition duration-300">
              View Dashboard
            </button>
          </div>
        </div>

        {/* --- RIGHT 3D CARD  */}
        <div className="relative h-[600px] w-full flex justify-center items-center perspective-1000 hidden md:flex">
             <div className="relative w-80 h-[450px] bg-white/10 backdrop-blur-xl border border-white/40 rounded-3xl shadow-2xl p-5 transform rotate-[-6deg] hover:rotate-0 transition duration-700 ease-out group">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/20 to-transparent opacity-50 pointer-events-none"></div>

                <div className="h-full flex flex-col relative z-10">
                    <div className="h-64 w-full rounded-2xl overflow-hidden mb-6 shadow-inner relative bg-black">
                       <img 
                          src={muranoLamp} 
                          alt="Murano Style Lamp" 
                          className="h-full w-full object-cover transform group-hover:scale-110 transition duration-700"
                       />
                       <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-teal-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm z-10">
                          Top Seller
                       </div>
                    </div>

                    <div className="text-white mt-auto">
                        <h3 className="font-serif font-bold text-3xl mb-1">My Hero</h3>
                        <p className="text-sm text-emerald-100 opacity-80 mb-4">"Best platform for selling my glass art."</p>
                        
                        <div className="flex items-center justify-between border-t border-white/20 pt-4">
                           <div className="flex -space-x-2">
                              <div className="w-8 h-8 rounded-full bg-orange-400 border-2 border-white/20"></div>
                              <div className="w-8 h-8 rounded-full bg-purple-400 border-2 border-white/20"></div>
                           </div>
                           <span className="text-xs font-bold">128+ Reviews</span>
                        </div>
                    </div>
                </div>
             </div>
             <div className="absolute -z-10 w-96 h-96 bg-emerald-500/30 rounded-full blur-[80px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </div>
      
      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 w-full leading-none">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-auto">
           <path fill="#0f766e" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }) => (
    <div className="bg-teal-800/50 backdrop-blur border border-teal-700 p-8 rounded-2xl hover:bg-teal-800 transition group cursor-pointer hover:-translate-y-2 duration-300">
      <div className="w-14 h-14 bg-teal-900/80 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition border border-teal-600">
        <Icon className="text-emerald-400" size={28} />
      </div>
      <h3 className="text-white text-xl font-bold mb-3 font-serif">{title}</h3>
      <p className="text-emerald-100/70 text-sm leading-relaxed">{desc}</p>
    </div>
);

const FeaturesSection = () => {
    return (
      <section className="bg-teal-700 py-24 px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">Why Top Vendors Choose Glazzarto</h2>
            <p className="text-emerald-200 text-lg max-w-2xl mx-auto">Build trust with your customers and streamline your operations with our dedicated tools.</p>
          </div>
  
          <div className="grid md:grid-cols-4 gap-6">
            <FeatureCard icon={Package} title="Easy Upload" desc="Drag, drop, and sell in seconds using our intuitive dashboard." />
            <FeatureCard icon={Users} title="Verified Buyers" desc="Connect with serious collectors and architecture firms." />
            <FeatureCard icon={ShieldCheck} title="Secure Pay" desc="Guaranteed payouts, every time. Direct to your bank." />
            <FeatureCard icon={Award} title="Rewards" desc="Earn badges as you scale to unlock lower fees." />
          </div>
        </div>
      </section>
    );
};

const TierCard = ({ title, img, criteria, color }) => (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 flex flex-col items-center text-center hover:shadow-2xl transition transform hover:-translate-y-2 duration-300 relative overflow-hidden group">
      <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${color}`}></div>
      
      <div className="w-24 h-24 mb-6 rounded-full bg-gray-50 flex items-center justify-center shadow-inner group-hover:scale-110 transition duration-500">
         <img src={img} alt={title} className="w-16 h-16 object-contain" />
      </div>
      
      <h3 className="text-2xl font-bold text-gray-800 font-serif mb-2">{title}</h3>
      <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-6">High Volume & Quality</p>
      
      <div className="space-y-3 w-full text-left bg-gray-50 p-6 rounded-xl">
         {criteria.map((c, i) => (
           <div key={i} className="flex items-center text-sm text-gray-600 font-medium">
              <ShieldCheck size={16} className="text-teal-600 mr-3 flex-shrink-0" /> {c}
           </div>
         ))}
      </div>
    </div>
);

const TiersSection = () => {
    return (
      <section className="bg-gray-50 py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="bg-teal-100 text-teal-800 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">Key Milestones</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">Vendor Rewards & Recognition</h2>
            <p className="text-gray-500 text-lg">We reward vendors who deliver quality, consistency, and great customer experiences.</p>
          </div>
  
          <div className="grid md:grid-cols-3 gap-8">
            <TierCard 
              title="Silver Vendor" 
              img="https://cdn-icons-png.flaticon.com/512/179/179249.png" 
              color="from-gray-300 to-gray-500"
              criteria={['50+ Products Sold', '50-60% Positive Reviews', 'Clear Images & Details']}
            />
            <TierCard 
              title="Gold Vendor" 
              img="https://cdn-icons-png.flaticon.com/512/179/179251.png" 
              color="from-yellow-400 to-yellow-600"
              criteria={['500+ Products Sold', '80-95% Positive Reviews', 'Consistent Quality']}
            />
            <TierCard 
              title="Diamond Vendor" 
              img="https://cdn-icons-png.flaticon.com/512/190/190411.png" 
              color="from-blue-400 to-cyan-600"
              criteria={['1000+ Products Sold', '95%+ Positive Reviews', 'Top-quality Presentation']}
            />
          </div>
        </div>
      </section>
    );
};

const StatsSection = () => {
   return (
      <section className="py-24 px-8 bg-white">
         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
               <h2 className="text-4xl font-serif font-bold text-gray-900 mb-8">Why Badges Matter</h2>
               <div className="space-y-6">
                  <div className="flex items-start">
                     <div className="p-3 bg-teal-100 rounded-lg text-teal-800 mr-4"><ShieldCheck /></div>
                     <div>
                        <h4 className="font-bold text-gray-800 text-lg">Trust in Quality</h4>
                        <p className="text-gray-500">Badges show buyers you are a vetted professional.</p>
                     </div>
                  </div>
                  <div className="flex items-start">
                     <div className="p-3 bg-teal-100 rounded-lg text-teal-800 mr-4"><TrendingUp /></div>
                     <div>
                        <h4 className="font-bold text-gray-800 text-lg">Higher Visibility</h4>
                        <p className="text-gray-500">Gold & Diamond vendors appear first in search.</p>
                     </div>
                  </div>
               </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               {/* --- STATS IMAGE 1 --- */}
               <div className="relative bg-teal-800 rounded-2xl overflow-hidden h-64 group">
                  <img 
                    src={terrarium} 
                    alt="Active Vendors" 
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/90 to-transparent"></div>
                  
                  <div className="relative z-10 p-6 flex flex-col justify-end h-full text-white">
                    <span className="text-4xl font-bold mb-2">500+</span>
                    <span className="text-sm opacity-80">Active Vendors</span>
                  </div>
               </div>

               <div className="space-y-4">
                  <div className="bg-gray-100 rounded-2xl p-6 h-32 flex flex-col justify-center">
                     <span className="text-teal-700 font-bold text-2xl">40%</span>
                     <span className="text-xs text-gray-500">Avg Sales Growth</span>
                  </div>
                  
                  {/* --- STATS IMAGE 2 --- */}
                  <div className="h-28 rounded-2xl overflow-hidden relative">
                     <img 
                        src={frostedVase} 
                        alt="Growth" 
                        className="w-full h-full object-cover"
                     />
                  </div>
               </div>
            </div>
         </div>
      </section>
   )
}

const LandingPage = () => {
  return (
    <div className="font-sans antialiased bg-white selection:bg-teal-200">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <TiersSection />
      <StatsSection />
    </div>
  );
}

export default LandingPage;