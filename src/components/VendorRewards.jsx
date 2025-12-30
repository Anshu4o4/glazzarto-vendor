import React from 'react';
import { Award, Lock, CheckCircle, TrendingUp, Shield } from 'lucide-react';

const VendorRewards = () => {
  // Current Vendor State
  const currentSales = 120000;
  const currentRating = 4.8;

  const tiers = [
    {
      id: 'silver',
      name: "Silver Vendor",
      status: "unlocked", // current tier
      color: "bg-gradient-to-br from-gray-100 to-gray-300 border-gray-300",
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
      status: "progress", // working towards this
      progress: 72, 
      color: "bg-gradient-to-br from-yellow-50 to-orange-100 border-yellow-200",
      textColor: "text-yellow-800",
      icon: Award,
      criteria: [
        { label: "150+ Sales", met: true },
        { label: "80% Positive Reviews", met: true },
        { label: "Fast Shipping (< 2 days)", met: false } // Not met yet
      ],
      benefits: ["Premium Visibility", "Reduced Commission", "Dedicated Support"]
    },
    {
      id: 'diamond',
      name: "Diamond Vendor",
      status: "locked",
      color: "bg-gray-50 border-gray-200 opacity-70",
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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Rewards & Badges</h1>
        <p className="text-gray-500">Earn badges to unlock benefits and increase your visibility.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {tiers.map((tier) => (
          <div key={tier.id} className={`relative rounded-2xl border-2 p-6 transition-all duration-300 ${tier.color} ${tier.status === 'progress' ? 'ring-4 ring-yellow-100 scale-105 shadow-xl z-10' : 'shadow-sm'}`}>
            
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
               <div>
                  <h3 className={`text-xl font-bold ${tier.textColor}`}>{tier.name}</h3>
                  <span className="text-xs font-bold uppercase tracking-wider opacity-60">{tier.status === 'progress' ? 'Current Goal' : tier.status}</span>
               </div>
               <div className={`p-3 rounded-full bg-white/50 backdrop-blur shadow-sm`}>
                  <tier.icon size={24} className={tier.textColor} />
               </div>
            </div>

            {/* Progress Bar (Only for In-Progress tier) */}
            {tier.status === 'progress' && (
               <div className="mb-6">
                  <div className="flex justify-between text-xs font-bold text-yellow-800 mb-1">
                     <span>Progress</span>
                     <span>{tier.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                     <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${tier.progress}%` }}></div>
                  </div>
                  <p className="text-xs text-yellow-700 mt-2">Complete 2 more criteria to reach Gold status.</p>
               </div>
            )}

            {/* Criteria List */}
            <div className="bg-white/60 rounded-xl p-4 mb-4 backdrop-blur-sm">
               <h4 className="text-sm font-bold text-gray-700 mb-3">Criteria</h4>
               <ul className="space-y-2">
                  {tier.criteria.map((crit, idx) => (
                     <li key={idx} className="flex items-center text-sm text-gray-600">
                        {tier.status === 'locked' ? (
                           <div className="w-4 h-4 rounded-full border border-gray-300 mr-2"></div>
                        ) : crit.met ? (
                           <CheckCircle size={16} className="text-emerald-500 mr-2" />
                        ) : (
                           <div className="w-4 h-4 rounded-full border-2 border-gray-300 mr-2"></div>
                        )}
                        <span className={crit.met ? "font-medium text-gray-800" : ""}>{crit.label}</span>
                     </li>
                  ))}
               </ul>
            </div>

            {/* Benefits */}
            <div>
               <h4 className={`text-sm font-bold mb-2 ${tier.textColor}`}>Benefits</h4>
               <div className="flex flex-wrap gap-2">
                  {tier.benefits.map((b, i) => (
                     <span key={i} className="text-xs bg-white/80 px-2 py-1 rounded-md font-medium shadow-sm text-gray-600">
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