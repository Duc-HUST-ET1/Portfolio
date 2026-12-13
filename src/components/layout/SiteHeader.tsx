import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ThemeControl } from '../ui/ThemeControl';
import { Icon } from '../ui/Icon';
import type { NavigationItem } from './navigation';

type SiteHeaderProps = { navigationItems: readonly NavigationItem[] };

export function SiteHeader({ navigationItems }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(() => window.location.hash || '#home');
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash || '#home');
    window.addEventListener('hashchange', syncHash);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveHash(`#${visible[0].target.id}`);
    }, { rootMargin: '-15% 0px -55% 0px' });
    navigationItems.forEach(({ id }) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => { window.removeEventListener('hashchange', syncHash); observer.disconnect(); };
  }, [navigationItems]);

  useEffect(() => {
    if (!menuOpen) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); menuButtonRef.current?.focus(); }
    };
    const query = window.matchMedia('(min-width: 981px)');
    const resize = (event: MediaQueryListEvent) => { if (event.matches) setMenuOpen(false); };
    const focusOutside = (event: FocusEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    document.addEventListener('focusin', focusOutside);
    query.addEventListener('change', resize);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('focusin', focusOutside);
      query.removeEventListener('change', resize);
    };
  }, [menuOpen]);

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(event.currentTarget.hash.slice(1));
    setActiveHash(event.currentTarget.hash);
    setMenuOpen(false);
    target?.focus({ preventScroll: true });
  };

  return <header className="site-header" ref={headerRef}>
    <div className="site-container site-header-inner">
      <a className="site-brand" href="#home" onClick={handleNavigation} aria-label="Systems portfolio — back to introduction"><span className="brand-mark"><Icon name="layers" /></span><span>Systems<span className="brand-descriptor"> / portfolio</span></span></a>
      <nav className="site-navigation" id="primary-navigation" aria-label="Primary navigation" data-open={menuOpen}>
        <ul>{navigationItems.map(({ id, label }) => <li key={id}><a className="site-navigation-link" href={`#${id}`} aria-current={activeHash === `#${id}` ? 'location' : undefined} onClick={handleNavigation}>{label}</a></li>)}</ul>
      </nav>
      <div className="header-controls"><ThemeControl /><span className="header-divider" aria-hidden="true" /><button ref={menuButtonRef} className="menu-button icon-button" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(open => !open)}><span className="menu-icon" data-open={menuOpen} aria-hidden="true" /></button><a className="header-work-link" href="#projects" onClick={handleNavigation} hidden={!navigationItems.some(item => item.id === 'projects')}>Explore work <Icon name="arrow-up-right" /></a></div>
    </div>
  </header>;
}
