import React from 'react';

const TechParticles = () => {
  const techIcons = ['⚛️', '🟨', '🟢', '🍃', '⚡', '🎨', '💻', '🔗', '☁️', '📝', '🌐', '🔧'];
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Tech icon particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={`tech-${i}`}
          className="absolute text-2xl opacity-30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `techFloat ${10 + i}s linear infinite`,
            animationDelay: `${i * 0.8}s`
          }}
        >
          {techIcons[i % techIcons.length]}
        </div>
      ))}

      {/* Skill bars animation */}
      <div className="absolute inset-0">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`skillbar-${i}`}
            className="absolute bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full"
            style={{
              left: `${5 + i * 12}%`,
              top: `${20 + i * 10}%`,
              width: `${50 + Math.random() * 100}px`,
              height: '4px',
              animation: `skillGrow ${6 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
      </div>

      {/* Floating code brackets */}
      <div className="absolute inset-0">
        {['{ }', '< >', '[ ]', '( )', '=> ', '&&', '||', '==='].map((symbol, i) => (
          <div
            key={`symbol-${i}`}
            className="absolute font-mono text-lg font-bold opacity-25 text-cyan-400"
            style={{
              left: `${10 + i * 11}%`,
              top: `${15 + i * 8}%`,
              animation: `symbolPulse ${5 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.7}s`
            }}
          >
            {symbol}
          </div>
        ))}
      </div>

    </div>
  );
};

export default TechParticles;