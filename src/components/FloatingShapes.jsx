import React from 'react';

const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating geometric shapes */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={`shape-${i}`}
          className="absolute opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `floatShape ${8 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`
          }}
        >
          {i % 4 === 0 ? (
            <div 
              className="bg-gradient-to-r from-blue-400/30 to-cyan-500/30 rounded-full"
              style={{
                width: `${20 + Math.random() * 40}px`,
                height: `${20 + Math.random() * 40}px`,
              }}
            />
          ) : i % 4 === 1 ? (
            <div 
              className="bg-gradient-to-r from-purple-400/30 to-pink-500/30"
              style={{
                width: `${15 + Math.random() * 30}px`,
                height: `${15 + Math.random() * 30}px`,
                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
              }}
            />
          ) : i % 4 === 2 ? (
            <div 
              className="bg-gradient-to-r from-green-400/30 to-emerald-500/30"
              style={{
                width: `${18 + Math.random() * 35}px`,
                height: `${18 + Math.random() * 35}px`,
                clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
              }}
            />
          ) : (
            <div 
              className="bg-gradient-to-r from-orange-400/30 to-red-500/30"
              style={{
                width: `${16 + Math.random() * 32}px`,
                height: `${16 + Math.random() * 32}px`,
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
              }}
            />
          )}
        </div>
      ))}

    </div>
  );
};

export default FloatingShapes;