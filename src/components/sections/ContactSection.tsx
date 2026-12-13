import type { SocialLink } from '../../features/socialLinks/types';
import { Icon } from '../ui/Icon';
import { SectionHeading } from './SectionHeading';

export function ContactSection({ links }: { links: readonly SocialLink[] }) {
  return <section className="content-section contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
    <SectionHeading id="contact-title" index="06" label="Contact" title="Good things start with a conversation." />
    <ul className="contact-links">{links.map(link => <li key={link.id}><a href={link.href} target={link.target === 'new-tab' ? '_blank' : undefined} rel={link.target === 'new-tab' ? 'noopener noreferrer' : undefined}><span>{link.label}</span><Icon name="arrow-up-right" />{link.target === 'new-tab' && <span className="visually-hidden"> (opens in a new tab)</span>}</a></li>)}</ul>
  </section>;
}
