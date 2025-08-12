import React from 'react';

const FloatingSpheres = () => {
  return (
    <>
      {/* Large background spheres */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Blue sphere */}
        <div 
          className="absolute w-20 h-20 bg-blue-400/10 rounded-full blur-xl"
          style={{
            top: '15%',
            left: '10%',
            animation: 'float 15s ease-in-out infinite'
          }}
        />
        
        {/* Purple sphere */}
        <div 
          className="absolute w-26 h-26 bg-purple-400/10 rounded-full blur-xl"
          style={{
            top: '25%',
            right: '15%',
            animation: 'float 18s ease-in-out infinite 2s'
          }}
        />
        
        {/* Cyan sphere */}
        <div 
          className="absolute w-15 h-15 bg-cyan-400/10 rounded-full blur-lg"
          style={{
            top: '60%',
            left: '20%',
            animation: 'float 20s ease-in-out infinite 4s'
          }}
        />
        
        {/* Pink sphere */}
        <div 
          className="absolute w-23 h-23 bg-pink-400/10 rounded-full blur-xl"
          style={{
            top: '70%',
            right: '25%',
            animation: 'float 16s ease-in-out infinite 6s'
          }}
        />
        
        {/* Green sphere */}
        <div 
          className="absolute w-18 h-18 bg-green-400/10 rounded-full blur-lg"
          style={{
            top: '45%',
            left: '70%',
            animation: 'float 22s ease-in-out infinite 1s'
          }}
        />
        
        {/* Orange sphere */}
        <div 
          className="absolute w-28 h-28 bg-orange-400/10 rounded-full blur-xl"
          style={{
            top: '80%',
            left: '60%',
            animation: 'float 19s ease-in-out infinite 3s'
          }}
        />
        
        {/* Yellow sphere */}
        <div 
          className="absolute w-13 h-13 bg-yellow-400/10 rounded-full blur-md"
          style={{
            top: '35%',
            left: '50%',
            animation: 'float 17s ease-in-out infinite 5s'
          }}
        />
        
        {/* Indigo sphere */}
        <div 
          className="absolute w-20 h-20 bg-indigo-400/10 rounded-full blur-xl"
          style={{
            top: '55%',
            right: '40%',
            animation: 'float 21s ease-in-out infinite 7s'
          }}
        />
      </div>
      
      {/* CSS Animation */}
      <style>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) scale(1); 
          }
          25% { 
            transform: translateY(-26px) translateX(13px) scale(1.1); 
          }
          50% { 
            transform: translateY(-51px) translateX(0px) scale(0.9); 
          }
          75% { 
            transform: translateY(-26px) translateX(-13px) scale(1.05); 
          }
        }
      `}</style>
    </>
  );
};

export default FloatingSpheres; 