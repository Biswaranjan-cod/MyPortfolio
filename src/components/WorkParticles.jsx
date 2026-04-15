import React from 'react';

const WorkParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Professional icons */}
      <div className="absolute inset-0">
        {['💼', '🏢', '📈', '🎯', '⭐', '🏆', '📋', '✅', '🚀', '💡'].map((icon, i) => (
          <div
            key={`work-icon-${i}`}
            className="absolute text-2xl opacity-25"
            style={{
              left: `${8 + i * 8}%`,
              top: `${12 + i * 7}%`,
              animation: `workFloat ${10 + i}s ease-in-out infinite`,
              animationDelay: `${i * 1}s`
            }}
          >
            {icon}
          </div>
        ))}
      </div>

      {/* Timeline dots */}
      <div className="absolute inset-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`timeline-${i}`}
            className="absolute w-3 h-3 bg-gradient-to-r from-indigo-400/40 to-purple-500/40 rounded-full"
            style={{
              left: `${15 + i * 6}%`,
              top: `${25 + i * 4}%`,
              animation: `timelinePulse ${4 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`
            }}
          />
        ))}
      </div>

      {/* Achievement badges */}
      <div className="absolute inset-0">
        {['Frontend', 'Backend', 'MERN', 'React', 'Node.js', 'MongoDB'].map((tech, i) => (
          <div
            key={`badge-${i}`}
            className="absolute opacity-20 bg-gradient-to-r from-blue-500/30 to-purple-500/30 px-3 py-1 rounded-full text-xs font-bold text-white border border-blue-400/30"
            style={{
              left: `${5 + i * 14}%`,
              top: `${30 + i * 8}%`,
              animation: `badgeFloat ${8 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1.5}s`
            }}
          >
            {tech}
          </div>
        ))}
      </div>

      {/* Progress bars */}
      <div className="absolute inset-0">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={`progress-${i}`}
            className="absolute bg-gray-700/30 rounded-full overflow-hidden"
            style={{
              left: `${20 + i * 12}%`,
              top: `${40 + i * 8}%`,
              width: '80px',
              height: '6px',
              animation: `progressMove ${6 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`
            }}
          >
            <div 
              className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
              style={{
                width: `${60 + Math.random() * 40}%`,
                animation: `progressFill ${4 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`
              }}
            />
          </div>
        ))}
      </div>

    </div>
  );
};

export default WorkParticles;