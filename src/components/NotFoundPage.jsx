import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0F5B55] flex items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md w-full">
         <div className="text-[120px] font-serif font-bold text-[#2DD4BF] opacity-20 leading-none">404</div>
         <h1 className="text-4xl font-bold text-white mb-4 -mt-10 relative z-10">Page Not Found</h1>
         <p className="text-[#CCFBF1] mb-8 text-lg font-light">
            Oops! It seems like this piece of glass has shattered. The page you are looking for doesn't exist.
         </p>
         
         <button 
           onClick={() => navigate('/')}
           className="bg-white text-[#0F5B55] px-8 py-3.5 rounded-full font-bold shadow-lg hover:scale-105 transition flex items-center justify-center gap-2 mx-auto"
         >
            <Home size={20} /> Back Home
         </button>
      </div>
    </div>
  );
};

export default NotFoundPage;