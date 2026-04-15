import React, { useState, useEffect } from 'react';

const AnimatedTitle = () => {
  const titles = [
    'Frontend Developer',
    'Backend Developer'
  ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
        setIsVisible(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <span 
      className={`transition-all duration-300 ${
        isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-2'
      }`}
    >
      {titles[currentTitleIndex]}
    </span>
  );
};

export default AnimatedTitle;