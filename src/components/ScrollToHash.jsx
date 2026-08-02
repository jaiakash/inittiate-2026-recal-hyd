import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Client-side navigation doesn't trigger the browser's native "scroll to
// #hash on load" behavior, so cross-page links like /#about need this to
// land on the right section instead of the top of the page.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
