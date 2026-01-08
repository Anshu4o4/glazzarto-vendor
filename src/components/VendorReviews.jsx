import React from 'react';
import { Star, ThumbsUp, MessageSquare } from 'lucide-react';

const VendorReviews = () => {
  const ratingStats = {
     average: 4.8,
     total: 156,
     breakdown: [
        { stars: 5, count: 124, percent: '80%' },
        { stars: 4, count: 26, percent: '15%' },
        { stars: 3, count: 12, percent: '8%' },
        { stars: 2, count: 2, percent: '2%' },
        { stars: 1, count: 1, percent: '1%' },
     ]
  };

  const reviews = [
    { id: 1, user: "John D.", product: "Frosted Glass Vase", rating: 5, date: "Dec 25, 2025", text: "Absolutely stunning! The craftsmanship is incredible. My wife loved it as a gift." },
    { id: 2, user: "Sarah M.", product: "Crystal Wine Set", rating: 5, date: "Dec 24, 2025", text: "Perfect for dinner parties. The clarity of the glass is remarkable." },
    { id: 3, user: "Mike R.", product: "Decorative Bowl", rating: 4, date: "Dec 20, 2025", text: "Beautiful lamp, great packaging. Installation was a bit tricky but worth it." },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">Reviews & Ratings</h1>

      {/* --- Rating Overview Card --- */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10 mb-10 grid md:grid-cols-3 gap-10 items-center">
         
         {/* Left: Big Score */}
         <div className="text-center md:text-left md:border-r border-gray-100 pr-8">
            <div className="text-7xl font-bold text-[#0F5B55] mb-2">{ratingStats.average}</div>
            <div className="flex justify-center md:justify-start gap-1 mb-3">
               {[1,2,3,4,5].map(i => (
                  <Star key={i} size={24} className="fill-yellow-400 text-yellow-400" />
               ))}
            </div>
            <p className="text-gray-500 font-medium">Based on {ratingStats.total} reviews</p>
         </div>

         {/* Middle: Progress Bars */}
         <div className="col-span-2 space-y-4">
            {ratingStats.breakdown.map((stat) => (
               <div key={stat.stars} className="flex items-center gap-4">
                  <span className="text-sm font-bold text-gray-500 w-12 flex items-center gap-1">{stat.stars} <Star size={12} className="fill-gray-400 text-gray-400"/></span>
                  <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                     <div 
                        className={`h-full rounded-full ${stat.stars >= 4 ? 'bg-[#0F5B55]' : stat.stars === 3 ? 'bg-yellow-400' : 'bg-red-400'}`} 
                        style={{ width: stat.percent }}
                     ></div>
                  </div>
                  <span className="text-sm text-gray-400 w-10 text-right font-medium">{stat.percent}</span>
               </div>
            ))}
         </div>
      </div>

      {/* --- Recent Reviews List --- */}
      <h3 className="font-bold text-xl text-gray-800 mb-6">Recent Reviews</h3>
      <div className="space-y-6">
         {reviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-200">
               <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-[#E0F2F1] text-[#0F5B55] font-bold text-lg flex items-center justify-center">
                        {review.user.charAt(0)}
                     </div>
                     <div>
                        <h4 className="font-bold text-gray-900 text-lg">{review.user}</h4>
                        <p className="text-xs text-gray-500 font-medium">Purchased: <span className="text-[#0F5B55]">{review.product}</span></p>
                     </div>
                  </div>
                  <span className="text-xs text-gray-400 font-medium bg-gray-50 px-3 py-1 rounded-full">{review.date}</span>
               </div>
               
               <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                     <Star key={i} size={16} className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                  ))}
               </div>

               <p className="text-gray-600 leading-relaxed mb-6">"{review.text}"</p>

               <div className="flex items-center gap-6 border-t border-gray-50 pt-4">
                  <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-[#0F5B55] transition">
                     <ThumbsUp size={16} /> Helpful (12)
                  </button>
                  <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-[#0F5B55] transition">
                     <MessageSquare size={16} /> Reply
                  </button>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};

export default VendorReviews;