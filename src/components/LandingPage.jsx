import React from 'react';
import { 
  Package, Users, ShieldCheck, Award, TrendingUp, 
  Crown, Coins, Gem, ArrowRight, Activity 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';


const assets = {
  // Hero Background
  heroBg: "https://images.pexels.com/photos/3377405/pexels-photo-3377405.jpeg?auto=compress&cs=tinysrgb&w=1600",
  // Hero Card: Murano Style Glass Vase (Pexels Link - Guaranteed to Load)
  heroCard: "https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=800", 
  // Glass Blower
  glassBlower: "https://images.pexels.com/photos/11080922/pexels-photo-11080922.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Glassware Collection
  glassware: "https://images.pexels.com/photos/6612985/pexels-photo-6612985.jpeg?auto=compress&cs=tinysrgb&w=800",
  // Bottom CTA
  ctaBg: "https://images.pexels.com/photos/3616764/pexels-photo-3616764.jpeg?auto=compress&cs=tinysrgb&w=1600"
};

// --- NAVBAR ---
const Navbar = () => {
  return (
    <nav className="absolute top-0 w-full flex justify-between items-center px-6 md:px-12 py-6 z-50">
      <Link to="/" className="text-3xl font-bold text-white tracking-tight drop-shadow-md no-underline font-sans">
        Glazzarto
      </Link>
      
      <div className="hidden md:flex space-x-8 bg-white/90 backdrop-blur-md px-8 py-2.5 rounded-full shadow-lg border border-white/20">
        <Link to="/shop" className="text-[#282828] text-sm font-semibold hover:text-[#317B78] transition font-sans no-underline">Products</Link>
        <Link to="/categories" className="text-[#282828] text-sm font-semibold hover:text-[#317B78] transition font-sans no-underline">Categories</Link>
        <Link to="/vendors-list" className="bg-[#317B78] text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md hover:bg-[#25605d] transition font-sans no-underline">Vendors</Link>
        <Link to="/contact" className="text-[#282828] text-sm font-semibold hover:text-[#317B78] transition font-sans no-underline">Contact</Link>
      </div>

      <div className="flex items-center space-x-4">
        <Link to="/login" className="text-white font-semibold border border-white/40 px-6 py-2 rounded-full hover:bg-white/10 transition text-sm font-sans backdrop-blur-sm no-underline">
            Sign in
        </Link>
      </div>
    </nav>
  );
};

// --- HERO SECTION ---
const HeroSection = () => {
  const navigate = useNavigate();
  return (
    // Hardcoded styles to force Font and Background
    <section className="relative min-h-[110vh] flex items-center overflow-hidden pt-20" style={{ backgroundColor: '#317B78', fontFamily: 'Inter, sans-serif' }}>
      
      {/* 1. Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src={assets.heroBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #317B78 0%, rgba(49, 123, 120, 0.95) 50%, rgba(49, 123, 120, 0.4) 100%)' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full relative z-10">
        {/* Text Content */}
        <div className="text-white">
          <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-8">
             <span className="uppercase tracking-widest text-[#D8D5D5] text-xs font-bold font-sans">Vendor Portal 2.0</span>
          </div>
          
          {/* HEADLINE: Forced 2 lines with max-width */}
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-8 drop-shadow-lg font-sans max-w-xl">
            Sell Smarter. <br />
            Get Recognized.
          </h1>
          
          <p className="text-[#D8D5D5] text-lg md:text-xl mb-12 max-w-lg leading-relaxed font-light font-sans">
            Join Glazzarto and grow your glass business with verified buyers and a new reward-based recognition system.
          </p>
          
          <div className="flex flex-wrap gap-4 font-sans">
            <button 
              onClick={() => navigate('/signup')} 
              className="bg-white text-[#317B78] px-10 py-4 rounded-full font-bold hover:scale-105 transition shadow-lg text-lg"
            >
              Become a Vendor
            </button>
            <button 
              onClick={() => navigate('/dashboard')} 
              className="border border-white/40 text-white px-10 py-4 rounded-full font-medium hover:bg-white/10 transition backdrop-blur-sm text-lg"
            >
              How Rewards Work
            </button>
          </div>
        </div>

        {/* 3D Floating Card */}
        <div className="flex justify-center" style={{ perspective: '1000px' }}>
             <div className="relative w-[340px] h-[500px] rounded-[30px] overflow-hidden rotate-[-6deg] shadow-2xl border-[8px] border-white/10 group hover:rotate-0 transition duration-700 bg-black/20 backdrop-blur-sm">
                
                {/* IMAGE FIXED: Pexels URL, explicit opacity */}
                <div className="absolute inset-0 z-0 bg-gray-800">
                   <img 
                     src={assets.heroCard} 
                     alt="Top Seller" 
                     className="w-full h-full object-cover group-hover:scale-110 transition duration-1000"
                     style={{ display: 'block', opacity: 1 }}
                   />
                </div>
                
                {/* Card Tag */}
                <div className="absolute top-6 right-6 z-10 bg-white/90 px-4 py-1.5 rounded-full text-[#317B78] text-xs font-bold shadow-lg backdrop-blur-md font-sans">
                   Top Seller
                </div>
                
                {/* Card Content */}
                <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white z-10">
                   <h3 className="text-3xl font-bold mb-2 font-sans">Murano Glass Vase</h3>
                   <p className="text-sm opacity-90 text-gray-200 font-sans">"Best platform for selling."</p>
                   <div className="mt-4 flex items-center gap-2">
                      <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded font-sans">128+ Reviews</span>
                   </div>
                </div>
             </div>
        </div>
      </div>
    </section>
  );
};

// --- FEATURES SECTION ---
const FeaturesSection = () => {
    return (
      <section className="py-24 px-6 relative font-sans" style={{ backgroundColor: '#317B78' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-sans">Why Top Vendors Choose Glazzarto</h2>
            <p className="text-[#D8D5D5] text-xl max-w-2xl mx-auto font-light font-sans">Build trust with your customers and streamline your operations.</p>
          </div>
  
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Package, title: "Easy Upload", desc: "Drag, drop, and sell in seconds." },
              { icon: Users, title: "Verified Buyers", desc: "Connect with serious collectors." },
              { icon: ShieldCheck, title: "Secure Pay", desc: "Guaranteed payouts, every time." },
              { icon: Award, title: "Vendor Rewards", desc: "Earn badges as you scale." }
            ].map((item, index) => (
              <div key={index} className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center hover:-translate-y-2 transition duration-300 hover:bg-white/10 group cursor-pointer backdrop-blur-sm">
                <div className="w-16 h-16 mx-auto mb-6 bg-white/10 rounded-2xl flex items-center justify-center text-[#A4A0A0] group-hover:scale-110 transition group-hover:bg-white/20 group-hover:text-white">
                  <item.icon size={32} />
                </div>
                <h3 className="text-white text-xl font-bold mb-3 font-sans">{item.title}</h3>
                <p className="text-[#D8D5D5]/70 text-base leading-relaxed font-sans">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
};

// --- HOW SELLING WORKS ---
const HowSellingWorks = () => {
  return (
    <section className="pb-32 relative font-sans" style={{ backgroundColor: '#317B78' }}>
      <div className="pt-12 pb-40">
         <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-center text-white text-5xl font-bold mb-20 font-sans">How Selling Works</h2>
            
            <div className="relative flex flex-col md:flex-row justify-between items-center md:items-start w-full">
               <div className="hidden md:block absolute top-8 left-0 w-full h-[2px] bg-white/10 -z-0"></div>
               {['Register', 'Upload', 'Orders', 'Rewards', 'Grow'].map((step, index) => (
                 <div key={index} className="relative z-10 flex flex-col items-center text-center group w-full md:w-auto mb-8 md:mb-0">
                    <div className="w-16 h-16 bg-[#317B78] border-2 border-white text-white rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-xl group-hover:bg-white group-hover:text-[#317B78] transition duration-300 font-sans">
                      {`0${index + 1}`}
                    </div>
                    <h4 className="text-white font-bold text-xl mb-2 font-sans">{step}</h4>
                    <span className="text-[#D8D5D5]/60 text-sm uppercase tracking-wider font-medium font-sans">Step description</span>
                 </div>
               ))}
            </div>
         </div>
      </div>
      
      {/* Wave Separator */}
      <div className="absolute bottom-[-1px] left-0 w-full leading-none">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-auto block" style={{ fill: '#FFFFFF' }}>
           <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
};

// --- VENDOR REWARDS ---
const VendorRewards = () => {
  return (
    <section className="bg-white py-32 px-6 text-center font-sans">
       <div className="max-w-7xl mx-auto">
          <div className="mb-20">
             <span className="bg-[#D8D5D5]/30 text-[#317B78] text-xs font-bold uppercase px-6 py-2 rounded-full inline-block mb-6 tracking-widest font-sans">Why Glazzarto</span>
             <h2 className="text-5xl md:text-6xl font-bold text-[#282828] mb-6 font-sans">Vendor Rewards & Recognition</h2>
             <p className="text-[#686868] text-xl max-w-2xl mx-auto leading-relaxed font-sans">We reward vendors who deliver quality, consistency, and great customer experience.</p>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-10 items-end">
             {/* Silver */}
             <div className="bg-white border border-[#D8D5D5] rounded-[32px] p-10 w-full max-w-[350px] shadow-xl relative group hover:-translate-y-4 transition duration-500">
                <div className="w-24 h-24 bg-[#F8FAFC] rounded-full flex items-center justify-center mx-auto mb-8 text-gray-400 group-hover:scale-110 transition duration-500">
                   <Crown size={48} />
                </div>
                <h3 className="text-3xl font-bold text-[#282828] mb-2 font-sans">Silver Vendor</h3>
                <span className="text-[#A4A0A0] text-xs font-bold uppercase tracking-widest block mb-8 font-sans">Consistent & Reliable</span>
                <ul className="text-left text-[#686868] text-base space-y-4 font-sans">
                   {[ '300+ products sold', '55-60% positive reviews', 'Clear images & details' ].map((item, i) => (
                     <li key={i} className="flex items-center"><span className="text-[#317B78] font-bold mr-4 bg-[#D8D5D5]/30 rounded-full p-1"><ArrowRight size={12}/></span> {item}</li>
                   ))}
                </ul>
             </div>

             {/* Gold (Main Card) */}
             <div className="bg-[#FFFBEB] border-2 border-yellow-200 rounded-[32px] p-12 w-full max-w-[380px] shadow-2xl relative z-10 transform md:-translate-y-8 hover:-translate-y-12 transition duration-500">
                <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-8 text-yellow-500 group-hover:scale-110 transition">
                   <Coins size={48} />
                </div>
                <h3 className="text-4xl font-bold text-[#282828] mb-2 font-sans">Gold Vendor</h3>
                <span className="text-yellow-700 text-xs font-bold uppercase tracking-widest block mb-8 font-sans">High Volume & Quality</span>
                <ul className="text-left text-[#686868] text-base space-y-4 font-sans">
                   {[ '600+ products sold', '80-85% positive reviews', 'Consistent quality' ].map((item, i) => (
                     <li key={i} className="flex items-center"><span className="text-yellow-600 font-bold mr-4 bg-yellow-100 rounded-full p-1"><ArrowRight size={12}/></span> {item}</li>
                   ))}
                </ul>
             </div>

             {/* Diamond */}
             <div className="bg-white border border-blue-100 rounded-[32px] p-10 w-full max-w-[350px] shadow-xl relative group hover:-translate-y-4 transition duration-500">
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-8 text-blue-500 group-hover:scale-110 transition">
                   <Gem size={48} />
                </div>
                <h3 className="text-3xl font-bold text-[#282828] mb-2 font-sans">Diamond Vendor</h3>
                <span className="text-blue-400 text-xs font-bold uppercase tracking-widest block mb-8 font-sans">Elite Performance</span>
                <ul className="text-left text-[#686868] text-base space-y-4 font-sans">
                   {[ '900+ products sold', '90-95% positive reviews', 'Top-quality presentation' ].map((item, i) => (
                     <li key={i} className="flex items-center"><span className="text-blue-500 font-bold mr-4 bg-blue-50 rounded-full p-1"><ArrowRight size={12}/></span> {item}</li>
                   ))}
                </ul>
             </div>
          </div>
       </div>
    </section>
  )
}

const BadgesMatter = () => {
   return (
      <section className="bg-[#F8FAFC] py-32 px-6 font-sans">
         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
            <div>
               <h2 className="text-5xl md:text-6xl font-bold text-[#282828] mb-12 leading-tight font-sans">Why Badges Matter</h2>
               
               <div className="space-y-10">
                  <div className="flex gap-6 group">
                     <div className="w-14 h-14 bg-white border border-[#D8D5D5] text-[#317B78] rounded-2xl flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#317B78] group-hover:text-white transition duration-300">
                        <ShieldCheck size={28} />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#282828] text-xl mb-2 font-sans">Trust in quality</h4>
                        <p className="text-[#686868] text-lg leading-relaxed font-sans">Badges signal verified product excellence to potential buyers, increasing conversion rates.</p>
                     </div>
                  </div>
                  <div className="flex gap-6 group">
                     <div className="w-14 h-14 bg-white border border-[#D8D5D5] text-[#317B78] rounded-2xl flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#317B78] group-hover:text-white transition duration-300">
                        <TrendingUp size={28} />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#282828] text-xl mb-2 font-sans">Verified seller experience</h4>
                        <p className="text-[#686868] text-lg leading-relaxed font-sans">Show off your reliability and transaction history to stand out in the marketplace.</p>
                     </div>
                  </div>
               </div>
               
               <div className="flex gap-8 mt-16">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#D8D5D5] w-48 text-center">
                     <h3 className="text-[#317B78] text-4xl font-bold mb-2 font-sans">58%</h3>
                     <p className="text-[#686868] text-sm font-bold uppercase tracking-wider font-sans">Best Sellers</p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#D8D5D5] w-48 text-center">
                     <h3 className="text-[#317B78] text-4xl font-bold mb-2 font-sans">98%</h3>
                     <p className="text-[#686868] text-sm font-bold uppercase tracking-wider font-sans">Satisfaction</p>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-6 h-[600px]">
               <div className="relative row-span-2 rounded-[40px] overflow-hidden group shadow-2xl">
                  <img src={assets.glassBlower} alt="Active Vendors" className="w-full h-full object-cover transition duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#317B78]/90 to-transparent flex flex-col justify-end p-8">
                     <h3 className="text-white text-2xl font-bold mb-2 font-sans">Active Vendors</h3>
                     <p className="text-white/80 text-base font-sans">500+ members worldwide</p>
                  </div>
               </div>
               
               <div className="flex flex-col gap-6 h-full">
                  <div className="bg-white rounded-[40px] p-8 flex flex-col justify-center items-center text-center flex-1 shadow-xl border border-[#D8D5D5]">
                     <Activity size={48} className="text-[#317B78] mb-4" />
                     <h3 className="text-[#317B78] text-5xl font-bold mb-2 font-sans">40%</h3>
                     <p className="text-[#686868] font-medium font-sans">Avg Sales Growth</p>
                  </div>
                  <div className="relative rounded-[40px] overflow-hidden flex-1 group shadow-xl">
                     <img src={assets.glassware} alt="Categories" className="w-full h-full object-cover transition duration-1000 group-hover:scale-110" />
                     <div className="absolute inset-0 bg-gradient-to-t from-[#317B78]/90 to-transparent flex flex-col justify-end p-8">
                        <h3 className="text-white text-2xl font-bold mb-1 font-sans">Categories</h3>
                        <p className="text-white/80 text-sm font-sans">25+ Unique Types</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   )
}

const BottomCTA = () => {
   const navigate = useNavigate();
   return (
      <section className="py-32 px-6 bg-white font-sans">
         <div className="max-w-7xl mx-auto">
            <div className="relative rounded-[48px] overflow-hidden h-[500px] flex items-center justify-center text-center shadow-2xl">
               <img src={assets.ctaBg} alt="Background" className="absolute inset-0 w-full h-full object-cover" />
               <div className="absolute inset-0 bg-[#317B78]/80 backdrop-blur-sm"></div>
               
               <div className="relative z-10 px-6 max-w-4xl">
                  <h2 className="text-white text-5xl md:text-7xl font-bold mb-8 leading-tight font-sans">Ready to grow and get recognized?</h2>
                  <p className="text-white/90 text-xl mb-12 font-light font-sans">Join hundreds of successful vendors on Glazzarto today and start your journey to Diamond status.</p>
                  <div className="flex flex-wrap justify-center gap-6">
                     <button onClick={() => navigate('/signup')} className="bg-white text-[#317B78] px-10 py-4 rounded-full font-bold hover:scale-105 transition shadow-[0_0_30px_rgba(255,255,255,0.3)] text-lg font-sans">
                        Become a Vendor
                     </button>
                     <button onClick={() => navigate('/dashboard')} className="border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition text-lg font-sans">
                        View Dashboard
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </section>
   )
}

const LandingPage = () => {
  return (
    <div className="font-sans">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowSellingWorks />
      <VendorRewards />
      <BadgesMatter />
      <BottomCTA />
    </div>
  );
}

export default LandingPage;