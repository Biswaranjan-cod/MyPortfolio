import { useState, useEffect } from 'react';

export const usePageLoader = () => {
  const [isLoading, setIsLoading] = useState(false);

  const showLoader = (duration = 1500) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, duration);
  };

  return { isLoading, showLoader };
};