import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates elements matching `[data-reveal]` inside a section container
 * cleanly with GSAP and automatic cleanup. Uses ScrollTrigger on scrolled
 * layouts and immediate entrance animation inside station overlays.
 */
export function useSectionReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const insideModal = Boolean(container.closest('[data-station-modal="true"]'));

    const ctx = gsap.context(() => {
      const targets = container.querySelectorAll('[data-reveal]');
      if (targets.length === 0) return;

      if (insideModal) {
        gsap.fromTo(
          targets,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      } else {
        gsap.fromTo(
          targets,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: container,
              start: 'top 78%',
              once: true,
            },
          },
        );
      }
    }, container);

    return () => ctx.revert();
  }, [containerRef]);
}
