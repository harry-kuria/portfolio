import React, { useEffect, useState, lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';

const BlogPage = lazy(() => import('./pages/BlogPage'));

const App: React.FC = () => {
  // Get initial path - check for redirect from 404.html
  const getInitialPath = () => {
    const storedPath = sessionStorage.getItem('redirectPath');
    if (storedPath) {
      sessionStorage.removeItem('redirectPath');
      const url = new URL(storedPath, window.location.origin);
      const cleanPath = url.pathname + url.search + url.hash;
      window.history.replaceState({}, '', cleanPath);
      return url.pathname;
    }
    return window.location.pathname;
  };

  const [currentPath, setCurrentPath] = useState(getInitialPath());

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      setCurrentPath(path);

      if (path === '/' && window.location.hash) {
        setTimeout(() => {
          const targetId = window.location.hash.replace('#', '');
          const element = document.getElementById(targetId);
          if (element) {
            const navHeight = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navHeight;
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth',
            });
          }
        }, 100);
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    handleLocationChange();
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const isBlog = currentPath === '/blog' || currentPath === '/blog/';

  return (
    <MotionConfig reducedMotion="user">
      {isBlog ? (
        <Suspense
          fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-purple-600 border-t-transparent animate-spin" />
            </div>
          }
        >
          <BlogPage />
        </Suspense>
      ) : (
        <Home />
      )}
    </MotionConfig>
  );
};

export default App;
