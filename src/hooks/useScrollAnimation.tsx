import { useRef } from 'react';

export const useScrollAnimation = (_threshold = 0.1) => {
  const ref = useRef<HTMLDivElement>(null);
  
  // Always return visible - scroll animations were causing content to be hidden
  // due to IntersectionObserver timing issues
  return { ref, isVisible: true };
};
