import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll to top of page with smooth animation
 * @param {Boolean} smooth - Use smooth scroll (default: true)
 */
export const scrollToTop = (smooth = true) => {
  window.scrollTo({
    top: 0,
    behavior: smooth ? 'smooth' : 'auto'
  });
};

/**
 * Scroll to specific element by ID
 * @param {String} elementId - ID of the element to scroll to
 * @param {Number} offset - Offset from top in pixels (default: 100 for fixed header)
 * @param {Boolean} smooth - Use smooth scroll (default: true)
 */
export const scrollToSection = (elementId, offset = 100, smooth = true) => {
  const element = document.getElementById(elementId);
  
  if (!element) {
    console.warn(`Element with id "${elementId}" not found`);
    return;
  }
  
  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - offset;
  
  window.scrollTo({
    top: offsetPosition,
    behavior: smooth ? 'smooth' : 'auto'
  });
};

/**
 * Scroll a specific container to a section within it
 * @param {String} containerId - ID of the scroll container
 * @param {String} elementId - ID of the element to scroll to
 * @param {Number} offset - Offset from container top in pixels
 * @param {Boolean} smooth - Use smooth scroll (default: true)
 */
export const scrollContainerToSection = (containerId, elementId, offset = 16, smooth = true) => {
  const container = document.getElementById(containerId);
  const element = document.getElementById(elementId);
  if (!container || !element) {
    console.warn(`Container "${containerId}" or element "${elementId}" not found`);
    return;
    }
  const containerTop = container.getBoundingClientRect().top + container.scrollTop;
  const targetTop = element.offsetTop - container.offsetTop - offset;
  container.scrollTo({ top: targetTop, behavior: smooth ? 'smooth' : 'auto' });
};

/**
 * Scroll to element with selector
 * @param {String} selector - CSS selector
 * @param {Number} offset - Offset from top in pixels (default: 100)
 * @param {Boolean} smooth - Use smooth scroll (default: true)
 */
export const scrollToElement = (selector, offset = 100, smooth = true) => {
  const element = document.querySelector(selector);
  
  if (!element) {
    console.warn(`Element with selector "${selector}" not found`);
    return;
  }
  
  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - offset;
  
  window.scrollTo({
    top: offsetPosition,
    behavior: smooth ? 'smooth' : 'auto'
  });
};

/**
 * React Hook: Scroll to top on route change
 * Usage: Place <ScrollToTop /> inside BrowserRouter
 */
export const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    scrollToTop(false); // Instant scroll on route change
  }, [pathname]);
  
  return null;
};

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @returns {Boolean} - True if element is in viewport
 */
export const isInViewport = (element) => {
  if (!element) return false;
  
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
};

/**
 * Get current scroll position
 * @returns {Object} - { x, y } scroll position
 */
export const getScrollPosition = () => {
  return {
    x: window.pageXOffset || document.documentElement.scrollLeft,
    y: window.pageYOffset || document.documentElement.scrollTop
  };
};

/**
 * React Hook: Track scroll position
 * @returns {Object} - { x, y } scroll position
 */
export const useScrollPosition = () => {
  const [scrollPosition, setScrollPosition] = React.useState(getScrollPosition());
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(getScrollPosition());
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  return scrollPosition;
};

/**
 * React Hook: Detect if scrolled past certain point
 * @param {Number} threshold - Scroll threshold in pixels
 * @returns {Boolean} - True if scrolled past threshold
 */
export const useScrollThreshold = (threshold = 100) => {
  const [isPast, setIsPast] = React.useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      setIsPast(scrollY > threshold);
    };
    
    handleScroll(); // Check initial state
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold]);
  
  return isPast;
};
