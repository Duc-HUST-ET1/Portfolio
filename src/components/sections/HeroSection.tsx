import type { Profile } from '../../features/profile/types';
import { isSafeExternalHref } from '../../features/shared/links';
import { ContentImage } from '../ui/ContentImage';
import { Icon } from '../ui/Icon';
import { SignalField } from '../ui/SignalField';
import { MotionControl } from '../ui/MotionControl';

type HeroSectionProps = { profile: Profile; hasProjects?: boolean; hasContact?: boolean };

function SystemsConcept() {
  return <figure className="systems-concept" aria-label="Conceptual model: networks, systems, and software connect to support reliable solutions.">
    <div className="concept-topline"><span className="concept-dot" />Connected by design<span className="concept-version">01 — 03</span></div>
    <div className="concept-art" aria-hidden="true">
      <SignalField />
      <div className="concept-orb"><div className="orb-latitude" /><div className="orb-longitude" /><Icon name="layers" /></div>
      <div className="concept-node node-software"><span className="node-icon"><Icon name="code" /></span><div><small>01 / BUILD</small><strong>Software</strong></div><span className="node-light" /></div>
      <div className="concept-node node-systems"><span className="node-icon"><Icon name="server" /></span><div><small>02 / RUN</small><strong>Systems</strong></div><span className="node-light" /></div>
      <div className="concept-node node-network"><span className="node-icon"><Icon name="network" /></span><div><small>03 / CONNECT</small><strong>Networks</strong></div><span className="node-light" /></div>
      <span className="concept-plus plus-one">+</span><span className="concept-plus plus-two">+</span>
    </div>
    <figcaption><span>One connected perspective.</span><span>Conceptual model</span></figcaption>
  </figure>;
}

export function HeroSection({ profile, hasProjects = false, hasContact = false }: HeroSectionProps) {
  const resume = profile.resumeLink && profile.resumeLink.label.trim() && isSafeExternalHref(profile.resumeLink.href) ? profile.resumeLink : undefined;
  const image = profile.image?.src.trim() && profile.image.alt.trim() ? profile.image : undefined;
  const name = profile.name?.trim();
  const headline = profile.headline?.trim();
  return <section className="home-hero" id="home" tabIndex={-1} aria-labelledby="hero-title">
    <div className="hero-main">
      <div className="home-hero-copy">
        <div className="hero-utilities"><p className="eyebrow"><span className="eyebrow-dot" />Engineering portfolio</p><MotionControl /></div>
        <h1 id="hero-title">{name || headline || <><span>Systems thinking.</span><span className="hero-title-accent">Software with purpose.</span></>}</h1>
        {name && headline && <p className="hero-role">{headline}</p>}
        <p className="hero-intro">{profile.shortIntroduction?.trim() || 'Exploring the space between networks, systems, and software. Selected work, with the thinking behind it.'}</p>
        {profile.location?.trim() && <p className="hero-location"><Icon name="globe" />{profile.location.trim()}</p>}
        {profile.availabilityStatus && profile.availabilityStatus !== 'unspecified' && <p className={`availability-indicator${profile.availabilityStatus === 'open-to-opportunities' ? ' is-open' : ''}`}><span aria-hidden="true" />{profile.availabilityStatus === 'open-to-opportunities' ? 'Open to opportunities' : 'Not currently looking'}</p>}
        {(hasProjects || hasContact || resume) && <div className="hero-actions">
          {hasProjects && <a className="portfolio-button button-primary" href="#projects">Explore the work <Icon name="arrow-down" /></a>}
          {resume ? <a className="portfolio-button button-quiet" href={resume.href} target={resume.target === 'new-tab' ? '_blank' : undefined} rel={resume.target === 'new-tab' ? 'noopener noreferrer' : undefined}>{resume.label}<Icon name="arrow-up-right" />{resume.target === 'new-tab' && <span className="visually-hidden"> (opens in a new tab)</span>}</a> : hasContact && <a className="portfolio-button button-quiet" href="#contact">Get in touch <Icon name="arrow-up-right" /></a>}
        </div>}
      </div>
      {image ? <div className="hero-portrait"><ContentImage image={image} eager fallback={<SystemsConcept />} /></div> : <SystemsConcept />}
    </div>
    <div className="hero-foundations" aria-label="Portfolio themes">
      <p>A wider view.<br /><strong>Better connections.</strong></p>
      <div><Icon name="network" /><span>Networks<small>Where connections begin</small></span></div>
      <div><Icon name="layers" /><span>Systems<small>How the pieces work together</small></span></div>
      <div><Icon name="code" /><span>Software<small>Turning ideas into interactions</small></span></div>
    </div>
  </section>;
}
