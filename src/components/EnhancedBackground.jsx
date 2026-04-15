import React from 'react';

const EnhancedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated Gradient Mesh */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tl from-cyan-900/20 via-indigo-900/20 to-violet-900/20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`orb-${i}`}
            className="absolute rounded-full blur-3xl opacity-30"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + i * 8}%`,
              width: `${100 + i * 20}px`,
              height: `${100 + i * 20}px`,
              background: `linear-gradient(45deg, 
                hsl(${i * 45}, 70%, 50%), 
                hsl(${(i * 45 + 60) % 360}, 70%, 60%))`,
              animation: `orbFloat ${15 + i * 3}s ease-in-out infinite`,
              animationDelay: `${i * 2}s`
            }}
          />
        ))}
      </div>

      {/* Matrix Rain Effect */}
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={`matrix-${i}`}
            className="absolute text-green-400 font-mono text-xs leading-tight"
            style={{
              left: `${i * 6.67}%`,
              animation: `binaryRain ${8 + i}s linear infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          >
            {Array.from({ length: 50 }).map((_, j) => (
              <div key={j} className="mb-1">
                {String.fromCharCode(0x30A0 + Math.random() * 96)}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Geometric Patterns */}
      <div className="absolute inset-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`geo-${i}`}
            className="absolute opacity-20"
            style={{
              left: `${5 + i * 8}%`,
              top: `${10 + i * 7}%`,
              animation: `geometricFloat ${10 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1}s`
            }}
          >
            {i % 4 === 0 ? (
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500/40 to-cyan-500/40 rounded-full" />
            ) : i % 4 === 1 ? (
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500/40 to-pink-500/40 transform rotate-45" />
            ) : i % 4 === 2 ? (
              <div 
                className="w-8 h-8 bg-gradient-to-r from-green-500/40 to-emerald-500/40"
                style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
              />
            ) : (
              <div 
                className="w-8 h-8 bg-gradient-to-r from-orange-500/40 to-red-500/40"
                style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)' }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Flowing Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-15">
        <defs>
          <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={`flow-${i}`}
            d={`M ${i * 10}% 0% Q ${50 + i * 5}% ${50 + i * 3}% ${100 - i * 8}% 100%`}
            stroke="url(#flowGradient)"
            strokeWidth="2"
            fill="none"
            style={{
              animation: `lineFlow ${20 + i * 3}s ease-in-out infinite`,
              animationDelay: `${i * 1.5}s`
            }}
          />
        ))}
      </svg>

      {/* Particle System */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
              background: `hsl(${Math.random() * 360}, 70%, 60%)`,
              opacity: 0.4,
              animation: `particleMove ${10 + i}s linear infinite`,
              animationDelay: `${i * 0.2}s`
            }}
          />
        ))}
      </div>

      {/* Ripple Effects */}
      <div className="absolute inset-0">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={`ripple-${i}`}
            className="absolute border-2 border-blue-500/20 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${25 + i * 12}%`,
              width: `${50 + i * 30}px`,
              height: `${50 + i * 30}px`,
              animation: `ripple ${8 + i * 2}s ease-out infinite`,
              animationDelay: `${i * 2}s`
            }}
          />
        ))}
      </div>

      {/* Code Rain */}
      <div className="absolute inset-0 opacity-10">
        {['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript', 'CSS', 'HTML'].map((tech, i) => (
          <div
            key={`tech-rain-${i}`}
            className="absolute font-mono text-sm text-cyan-400 bg-gray-900/40 px-2 py-1 rounded border border-cyan-500/20"
            style={{
              left: `${8 + i * 13}%`,
              top: `${5 + i * 12}%`,
              animation: `codeFloat ${12 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1.8}s`
            }}
          >
            {tech}
          </div>
        ))}
      </div>

    </div>
  );
};

export default EnhancedBackground;