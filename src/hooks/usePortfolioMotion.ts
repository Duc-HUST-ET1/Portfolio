import { useEffect, useRef, type RefObject } from 'react';
import { useMotionPreference } from '../app/providers/MotionProvider';

const revealSelector = [
  '.home-hero-copy > :not(.hero-utilities)',
  '.hero-main > .systems-concept',
  '.hero-portrait',
  '.hero-foundations',
  '.section-heading-row',
  '.project-visual',
  '.project-card-body',
  '.skill-group',
  '.research-card',
  '.timeline-entry',
  '.contact-links',
].join(',');

/** Motion enhances already-visible content; failing or disabling it never hides text. */
export function usePortfolioMotion(root: RefObject<HTMLDivElement | null>) {
  const { enabled } = useMotionPreference();
  const seen = useRef(new WeakSet<Element>());

  useEffect(() => {
    const container = root.current;
    if (!container || !enabled || !('IntersectionObserver' in window)) return;

    const animations = new Set<Animation>();
    const styles = getComputedStyle(document.documentElement);
    const duration = Number.parseFloat(styles.getPropertyValue('--motion-reveal')) || 600;
    const stagger = Number.parseFloat(styles.getPropertyValue('--motion-stagger')) || 60;
    const easing = styles.getPropertyValue('--ease-standard').trim();
    const stopEntries = () => animations.forEach(animation => animation.cancel());
    let heroIndex = 0;
    const heroOrder = new WeakMap<Element, number>();

    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || seen.current.has(entry.target)) return;
        seen.current.add(entry.target);
        reveal.unobserve(entry.target);
        if (document.hidden || document.documentElement.dataset.input === 'keyboard' || !entry.target.animate) return;
        const illustration = entry.target.matches('.systems-concept, .hero-portrait');
        const animation = entry.target.animate([
          { opacity: 0, transform: illustration ? 'scale(0.97)' : 'translateY(8px)' },
          { opacity: 1, transform: illustration ? 'scale(1)' : 'translateY(0)' },
        ], {
          duration,
          delay: Math.min(heroOrder.get(entry.target) ?? 0, 3) * stagger,
          easing,
          fill: 'backwards',
        });
        animation.id = 'portfolio-reveal';
        animations.add(animation);
        animation.oncancel = () => animations.delete(animation);
        animation.onfinish = () => animation.cancel();
      });
    }, { rootMargin: '0px 0px 48px 0px', threshold: 0.05 });

    container.querySelectorAll(revealSelector).forEach(element => {
      if (seen.current.has(element)) return;
      if (element.closest('#home')) heroOrder.set(element, heroIndex++);
      reveal.observe(element);
    });

    // Only illustrative diagrams loop, and only while visible. New image fallbacks
    // and paginated artwork are registered without animating search results.
    const scenes = new WeakSet<Element>();
    const sceneObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        (entry.target as HTMLElement).dataset.inView = String(entry.isIntersecting);
      });
    }, { threshold: 0.05 });
    const observeScenes = () => {
      container.querySelectorAll<HTMLElement>('.systems-concept, .lan-artwork').forEach(element => {
        if (scenes.has(element)) return;
        scenes.add(element);
        sceneObserver.observe(element);
      });
    };
    observeScenes();
    const mutationObserver = new MutationObserver(observeScenes);
    mutationObserver.observe(container, { childList: true, subtree: true });

    const onKeyboard = (event: KeyboardEvent) => {
      if (!event.metaKey && !event.ctrlKey && !event.altKey) {
        stopEntries();
        container.querySelectorAll(revealSelector).forEach(element => seen.current.add(element));
      }
    };
    const onVisibility = () => { if (document.hidden) stopEntries(); };
    const onFocus = () => stopEntries();
    document.addEventListener('keydown', onKeyboard, true);
    document.addEventListener('visibilitychange', onVisibility);
    container.addEventListener('focusin', onFocus);
    return () => {
      stopEntries();
      reveal.disconnect();
      sceneObserver.disconnect();
      mutationObserver.disconnect();
      document.removeEventListener('keydown', onKeyboard, true);
      document.removeEventListener('visibilitychange', onVisibility);
      container.removeEventListener('focusin', onFocus);
    };
  }, [root, enabled]);
}
