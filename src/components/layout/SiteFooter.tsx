import type { ReactNode } from 'react';
import { Icon } from '../ui/Icon';

type SiteFooterProps = { children?: ReactNode };

export function SiteFooter({ children }: SiteFooterProps) {
  return <footer className="site-footer"><div className="site-container site-footer-inner">
    <div><a className="site-brand footer-brand" href="#home"><span className="brand-mark"><Icon name="layers" /></span><span>Systems<span className="brand-descriptor"> / portfolio</span></span></a><p className="site-footer-note">Networks. Systems. Software.</p></div>
    {children}
    <a className="back-to-top" href="#home">Back to top <Icon name="arrow-up-right" /></a>
  </div></footer>;
}
