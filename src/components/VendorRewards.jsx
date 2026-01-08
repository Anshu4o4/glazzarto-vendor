import React from 'react';
import { Award, Lock, CheckCircle, Shield } from 'lucide-react';

const VendorRewards = () => {
  const tiers = [
    {
      id: 'silver',
      name: "Silver Vendor",
      status: "unlocked", 
      color: "bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200",
      textColor: "text-gray-800",
      icon: Shield,
      criteria: [
        { label: "50+ Sales", met: true },
        { label: "4.0+ Rating", met: true },
        { label: "Quality Images", met: true }
      ],
      benefits: ["Enhanced Visibility", "Priority Support"]
    },
    {
      id: 'gold',
      name: "Gold Vendor",
      status: "progress",
      progress: 72, 
      color: "bg-gradient-to-br from-[#FEF3C7] to-[#FFFBEB] border-yellow-200",
      textColor: "text-yellow-900",
      icon: Award,
      criteria: [
        { label: "150+ Sales", met: true },
        { label: "80% Positive Reviews", met: true },
        { label: "Fast Shipping (< 2 days)", met: false }
      ],
      benefits: ["Premium Visibility", "Reduced Commission", "Dedicated Support"]
    },
    {
      id: 'diamond',
      name: "Diamond Vendor",
      status: "locked",
      color: "bg-gray-50 border-gray-100 opacity-60 grayscale",
      textColor: "text-gray-400",
      icon: Lock,
      criteria: [
        { label: "1000+ Sales", met: false },
        { label: "4.8+ Rating", met: false },
        { label: "Consistent Quality", met: false }
      ],
      benefits: ["Top Tier Visibility", "Lowest Commission", "Exclusive Events"]
    }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Rewards & Badges</h1>
        <p className="text-gray-500">Earn badges to unlock benefits and increase your visibility.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {tiers.map((tier) => (
          <div key={tier.id} className={`relative rounded-3xl border-2 p-8 transition-all duration-300 ${tier.color} ${tier.status === 'progress' ? 'ring-4 ring-yellow-100/50 shadow-2xl scale-105 z-10' : 'shadow-sm'}`}>
            
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
               <div>
                  <h3 className={`text-2xl font-bold ${tier.textColor}`}>{tier.name}</h3>
                  <span className="text-xs font-bold uppercase tracking-wider opacity-60 block mt-1">
                    {tier.status === 'progress' ? 'Current Goal' : tier.status === 'unlocked' ? 'Achieved' : 'Locked'}
                  </span>
               </div>
               <div className={`p-4 rounded-full bg-white/60 backdrop-blur shadow-sm`}>
                  <tier.icon size={28} className={tier.textColor} />
               </div>
            </div>

            {/* Progress Bar */}
            {tier.status === 'progress' && (
               <div className="mb-8 bg-white/50 p-4 rounded-xl">
                  <div className="flex justify-between text-xs font-bold text-yellow-800 mb-2">
                     <span>Progress to Gold</span>
                     <span>{tier.progress}%</span>
                  </div>
                  <div className="h-3 bg-white rounded-full overflow-hidden shadow-inner">
                     <div className="h-full bg-yellow-500 rounded-full transition-all duration-1000" style={{ width: `${tier.progress}%` }}></div>
                  </div>
               </div>
            )}

            {/* Criteria List */}
            <div className="bg-white/60 rounded-2xl p-6 mb-6 backdrop-blur-sm border border-white/50">
               <h4 className="text-xs font-bold text-gray-500 uppercase mb-4">Requirements</h4>
               <ul className="space-y-3">
                  {tier.criteria.map((crit, idx) => (
                     <li key={idx} className="flex items-center text-sm text-gray-600">
                        {tier.status === 'locked' ? (
                           <div className="w-5 h-5 rounded-full border border-gray-300 mr-3 flex items-center justify-center"></div>
                        ) : crit.met ? (
                           <CheckCircle size={20} className="text-[#0F5B55] mr-3 fill-[#E0F2F1]" />
                        ) : (
                           <div className="w-5 h-5 rounded-full border-2 border-gray-300 mr-3"></div>
                        )}
                        <span className={crit.met ? "font-bold text-gray-800" : ""}>{crit.label}</span>
                     </li>
                  ))}
               </ul>
            </div>

            {/* Benefits */}
            <div>
               <h4 className={`text-xs font-bold mb-3 uppercase ${tier.textColor} opacity-80`}>Unlocks Benefits</h4>
               <div className="flex flex-wrap gap-2">
                  {tier.benefits.map((b, i) => (
                     <span key={i} className="text-xs bg-white/90 px-3 py-1.5 rounded-lg font-bold shadow-sm text-gray-600 border border-black/5">
                        {b}
                     </span>
                  ))}
               </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorRewards;