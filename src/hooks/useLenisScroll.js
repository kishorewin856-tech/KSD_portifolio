import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const NAVBAR_OFFSET = -84;

/**
 * Initializes Lenis smooth scrolling when `prefers-reduced-motion` is not enabled,
 * intercepts in-page `#section` anchor links for fluid navigation, and exposes `scrollToTop`.
 */
export function useLenisScroll() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = null;

    const initLenis = () => {
      if (mediaQuery.matches) {
        if (lenisRef.current) {
          lenisRef.current.destroy();
          lenisRef.current = null;
        }
        return;
      }

      if (lenisRef.current) return;

      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      lenisRef.current = lenis;

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);
    };

    const handleMotionPreferenceChange = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      initLenis();
    };

    const handleAnchorClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: NAVBAR_OFFSET,
          duration: 1.1,
        });
      } else {
        const targetTop =
          target.getBoundingClientRect().top + window.scrollY + NAVBAR_OFFSET;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'auto' });
      }

      if (window.location.hash !== href) {
        window.history.pushState(null, '', href);
      }
    };

    initLenis();
    mediaQuery.addEventListener('change', handleMotionPreferenceChange);
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      mediaQuery.removeEventListener('change', handleMotionPreferenceChange);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { scrollToTop };
}
