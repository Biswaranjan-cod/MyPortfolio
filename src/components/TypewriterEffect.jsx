import React, { useState, useEffect } from 'react';

const TypewriterEffect = () => {
  const texts = [
    'Frontend Developer',
    'Backend Developer', 
    'MERN Stack Developer',
    'Full Stack Developer',
    'React.js Expert',
    'Node.js Developer'
  ];

  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 120;
    const pauseTime = isDeleting ? 500 : 2500;

    const timer = setTimeout(() => {
      const fullText = texts[currentTextIndex];

      if (!isDeleting && charIndex < fullText.length) {
        // Typing
        setCurrentText(fullText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        // Deleting
        setCurrentText(fullText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === fullText.length) {
        // Pause before deleting
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && charIndex === 0) {
        // Move to next text
        setIsDeleting(false);
        setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, currentTextIndex, texts]);

  // Cursor blinking effect
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <div className="relative inline-block">
      {/* Main typewriter text */}
      <span className="relative">
        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent font-bold">
          {currentText}
        </span>
        
        {/* Animated cursor */}
        <span 
          className={`ml-1 font-bold text-cyan-400 transition-opacity duration-100 ${
            showCursor ? 'opacity-100' : 'opacity-0'
          }`}
        >
          |
        </span>
      </span>

      {/* Glowing background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-blue-500/20 via-purple-500/20 to-pink-500/20 blur-xl -z-10 animate-pulse"></div>
      
      {/* Floating particles around text */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full opacity-60"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 20}%`,
              animation: `typewriterParticle ${3 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`
            }}
          />
        ))}
      </div>

      {/* Code brackets animation */}
      <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 text-cyan-400/60 font-mono text-lg animate-pulse">
        {'<'}
      </div>
      <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-cyan-400/60 font-mono text-lg animate-pulse" style={{ animationDelay: '0.5s' }}>
        {'>'}
      </div>

      {/* Underline animation */}
      <div className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 animate-pulse" 
           style={{ 
             width: `${(currentText.length / 20) * 100}%`,
             transition: 'width 0.3s ease-out'
           }}>
      </div>

      {/* Terminal-style background */}
      <div className="absolute inset-0 bg-gray-900/10 border border-cyan-400/20 rounded-md -z-20 backdrop-blur-sm"></div>
    </div>
  );
};

export default TypewriterEffect;