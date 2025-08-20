import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * A custom hook to scroll the window to the top whenever the route changes.
 * This is essential for a good user experience in a single-page application (SPA),
 * as internal navigation does not automatically reset the scroll position.
 */
function useScrollToTop() {
  // Get the current location object from react-router-dom
  const { pathname } = useLocation();

  useEffect(() => {
    // When the pathname (route) changes, scroll the window to the top.
    window.scrollTo(0, 0);
  }, [pathname]); // The effect runs whenever the pathname changes.
}

export default useScrollToTop;
