import React from 'react';

const ContactParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Communication icons */}
      <div className="absolute inset-0">
        {['📧', '📱', '💬', '🌐', '📍', '🤝', '💼', '✨', '🚀', '💡'].map((icon, i) => (
          <div
            key={`contact-icon-${i}`}
            className="absolute text-3xl opacity-20"
            style={{
              left: `${7 + i * 9}%`,
              top: `${8 + i * 9}%`,
              animation: `contactFloat ${9 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`
            }}
          >
            {icon}
          </div>
        ))}
      </div>

      {/* Message bubbles */}
      <div className="absolute inset-0">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`bubble-${i}`}
            className="absolute opacity-15"
            style={{
              left: `${12 + i * 11}%`,
              top: `${15 + i * 10}%`,
              animation: `bubbleFloat ${7 + i}s ease-in-out infinite`,
              animationDelay: `${i * 1.2}s`
            }}
          >
            <div className="bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-2xl px-4 py-2 text-xs text-white border border-blue-400/20">
              {i % 3 === 0 ? "Hello!" : i % 3 === 1 ? "Let's connect" : "Get in touch"}
            </div>
          </div>
        ))}
      </div>

      {/* Network connections */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <linearGradient id="contactNetworkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        
        {Array.from({ length: 15 }).map((_, i) => (
          <g key={`network-${i}`}>
            <circle
              cx={`${20 + i * 5}%`}
              cy={`${30 + (i % 3) * 20}%`}
              r="2"
              fill="url(#contactNetworkGradient)"
              style={{
                animation: `networkPulse ${3 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`
              }}
            />
            {i < 14 && (
              <line
                x1={`${20 + i * 5}%`}
                y1={`${30 + (i % 3) * 20}%`}
                x2={`${20 + (i + 1) * 5}%`}
                y2={`${30 + ((i + 1) % 3) * 20}%`}
                stroke="url(#contactNetworkGradient)"
                strokeWidth="1"
                style={{
                  animation: `networkFlow ${5 + i}s ease-in-out infinite`,
                  animationDelay: `${i * 0.3}s`
                }}
              />
            )}
          </g>
        ))}
      </svg>

      {/* Floating email envelopes */}
      <div className="absolute inset-0">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={`envelope-${i}`}
            className="absolute opacity-20"
            style={{
              left: `${25 + i * 15}%`,
              top: `${20 + i * 15}%`,
              animation: `envelopeFloat ${12 + i * 2}s linear infinite`,
              animationDelay: `${i * 2}s`
            }}
          >
            <div className="w-8 h-6 bg-gradient-to-r from-yellow-400/40 to-orange-500/40 rounded border border-yellow-400/30 relative">
              <div className="absolute inset-1 border-t border-yellow-400/50 transform rotate-45 origin-top-left"></div>
              <div className="absolute inset-1 border-t border-yellow-400/50 transform -rotate-45 origin-top-right"></div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ContactParticles;