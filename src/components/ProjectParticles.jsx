import React from 'react';

const ProjectParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Project-themed background particles */}
      <div className="absolute inset-0">
        {/* Floating project icons */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`icon-${i}`}
            className="absolute text-2xl opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          >
            {['💻', '🌐', '📱', '🚀', '⚡', '🎯', '🔧', '📊'][i]}
          </div>
        ))}

        {/* Floating code windows */}
        {[...Array(4)].map((_, i) => (
          <div
            key={`window-${i}`}
            className="absolute w-16 h-10 bg-gray-800 rounded opacity-10 border border-gray-600"
            style={{
              left: `${Math.random() * 90}%`,
              top: `${Math.random() * 90}%`,
              animation: `drift ${4 + Math.random() * 2}s linear infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <div className="w-full h-2 bg-gray-700 rounded-t flex items-center px-1">
              <div className="w-1 h-1 bg-red-400 rounded-full mr-1"></div>
              <div className="w-1 h-1 bg-yellow-400 rounded-full mr-1"></div>
              <div className="w-1 h-1 bg-green-400 rounded-full"></div>
            </div>
          </div>
        ))}

        {/* Connecting lines */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`line-${i}`}
            className="absolute bg-gradient-to-r from-blue-500 to-purple-500 opacity-10"
            style={{
              left: `${Math.random() * 80}%`,
              top: `${Math.random() * 80}%`,
              width: `${20 + Math.random() * 40}px`,
              height: '1px',
              transform: `rotate(${Math.random() * 360}deg)`,
              animation: `pulse ${2 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

    </div>
  );
};

export default ProjectParticles;