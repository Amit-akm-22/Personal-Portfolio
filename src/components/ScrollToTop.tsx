import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const resetHomeToTop = (pathname: string) => {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  if (pathname === '/' && window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    resetHomeToTop(pathname);
    const rafId = window.requestAnimationFrame(() => resetHomeToTop(pathname));
    const timerId = window.setTimeout(() => resetHomeToTop(pathname), 60);

    const onHashOrPageShow = () => resetHomeToTop(window.location.pathname);
    window.addEventListener('hashchange', onHashOrPageShow);
    window.addEventListener('pageshow', onHashOrPageShow);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.removeEventListener('hashchange', onHashOrPageShow);
      window.removeEventListener('pageshow', onHashOrPageShow);
    };
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
