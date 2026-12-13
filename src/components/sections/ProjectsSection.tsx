import { useId, useRef, useState } from 'react';
import type { Project } from '../../features/projects/types';
import { isSafeExternalHref } from '../../features/shared/links';
import { ContentImage } from '../ui/ContentImage';
import { Icon } from '../ui/Icon';
import { SectionHeading } from './SectionHeading';

const PAGE_SIZE = 6;
const number = new Intl.NumberFormat('en');

function ProjectArtwork({ project, index }: { project: Project; index: number }) {
  if (project.id === 'lan-media') return <figure className="project-artwork lan-artwork">
    <figcaption><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>LAN_Media / Architecture overview</span></figcaption>
    <div className="lan-diagram" role="img" aria-label="Conceptual architecture: React clients connect to Node.js and Express through HTTP and WebSocket. Backend services use MySQL and local file storage.">
      <div className="diagram-node client-node"><Icon name="monitor" /><strong>React clients</strong><small>Chat · Presence · Calls</small></div>
      <div className="diagram-connector"><span>HTTP / WebSocket</span><span aria-hidden="true">↓</span></div>
      <div className="diagram-node server-node"><Icon name="server" /><strong>Node.js + Express</strong><small>API & real-time services</small></div>
      <div className="diagram-branches" aria-hidden="true"><span /><span /></div>
      <div className="diagram-storage"><div className="diagram-node"><Icon name="database" /><strong>MySQL</strong><small>Application data</small></div><div className="diagram-node"><Icon name="layers" /><strong>File storage</strong><small>Upload & download</small></div></div>
    </div>
    <p className="artwork-caption"><span className="concept-dot" />Conceptual architecture</p>
  </figure>;
  return <div className="project-artwork generic-artwork" aria-hidden="true"><span className="artwork-index">PROJECT / {number.format(index).padStart(2, '0')}</span><div className="generic-artwork-icon"><Icon name="code" /></div><span className="artwork-word">Ideas into systems.</span><span className="artwork-caption">Engineering notebook</span></div>;
}

export function ProjectCard({ project, index = 1 }: { project: Project; index?: number }) {
  const links = project.links?.filter(link => link.label.trim() && isSafeExternalHref(link.href)) ?? [];
  const technologies = [...(project.technologies ?? []), ...(project.tags ?? [])].filter(item => item.trim());
  const paragraphs = (project.longDescription ?? '').split(/\n\s*\n/).map(paragraph => paragraph.trim()).filter(Boolean);
  const contributions = project.contributions?.filter(item => item.label.trim() && item.description.trim()) ?? [];
  const highlights = project.technicalHighlights?.filter(item => item.trim()) ?? [];
  const hasDetails = paragraphs.length > 0 || contributions.length > 0 || highlights.length > 0;
  const cover = project.coverImage?.src.trim() && project.coverImage.alt.trim() ? project.coverImage : undefined;
  const artwork = <ProjectArtwork project={project} index={index} />;
  return <article className={`project-card${project.featured ? ' project-card-featured' : ''}`}>
    <div className="project-visual">{cover ? <ContentImage image={cover} className="project-cover" fallback={artwork} /> : artwork}</div>
    <div className="project-card-body">
      <div className="project-card-meta"><p className="project-kicker">{project.featured ? 'Featured project' : 'Project'} <span>/ {number.format(index).padStart(2, '0')}</span></p>{project.status && <span className="project-status">{project.status.replace('-', ' ')}</span>}</div>
      <h3>{project.title}</h3>
      {project.subtitle?.trim() && <p className="project-subtitle">{project.subtitle}</p>}
      <p className="project-description">{project.shortDescription}</p>
      {project.role?.trim() && <p className="project-role"><span>Role:</span> {project.role}</p>}
      {technologies.length > 0 && <div className="project-technologies"><ul className="content-tags" aria-label="Project technologies and tags">{technologies.slice(0, 6).map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>{technologies.length > 6 && <details className="extra-tags"><summary>+{number.format(technologies.length - 6)} more <span className="visually-hidden">technologies and tags</span></summary><ul className="content-tags">{technologies.slice(6).map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul></details>}</div>}
      {links.length > 0 && <ul className="project-links">{links.map(link => <li key={link.id}><a href={link.href} target={link.target === 'new-tab' ? '_blank' : undefined} rel={link.target === 'new-tab' ? 'noopener noreferrer' : undefined}>{link.kind === 'github' && <Icon name="github" />}<span>{link.label}</span><Icon name="arrow-up-right" />{link.target === 'new-tab' && <span className="visually-hidden"> (opens in a new tab)</span>}</a></li>)}</ul>}
    </div>
    {hasDetails && <details className="project-details"><summary><span>Explore project details<small>Contributions & technical decisions</small></span><span className="details-toggle"><Icon name="chevron-down" /></span></summary><div className="project-details-content">
      {paragraphs.length > 0 && <div className="project-long-description">{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>}
      {contributions.length > 0 && <section className="project-detail-group" aria-label="Key Contributions"><h4>Key Contributions</h4><ul className="project-detail-list">{contributions.map(({ label, description }, index) => <li key={index}><strong>{label}:</strong> {description}</li>)}</ul></section>}
      {highlights.length > 0 && <section className="project-detail-group" aria-label="Technical Highlights"><h4>Technical Highlights</h4><ul className="project-detail-list highlights-list">{highlights.map((highlight, index) => <li key={index}>{highlight}</li>)}</ul></section>}
    </div></details>}
  </article>;
}

export function ProjectsSection({ projects }: { projects: readonly Project[] }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const searchId = useId();
  const list = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const filtered = projects.filter(project => [project.title, project.subtitle, project.shortDescription, ...(project.technologies ?? []), ...(project.tags ?? [])].filter(Boolean).join(' ').normalize('NFKC').toLocaleLowerCase('en').includes(query.trim().normalize('NFKC').toLocaleLowerCase('en')));
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  function navigate(next: number) {
    setPage(next);
    list.current?.focus({ preventScroll: true });
    list.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  return <section className="content-section projects-section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
    <SectionHeading id="projects-title" index="01" label="Selected work" title="Built to connect." summary="A look at the work, the building blocks, and the details that bring them together." />
    <div className="projects-toolbar"><p className="project-count" role="status">{number.format(filtered.length)} {filtered.length === 1 ? 'project' : 'projects'}{query.trim() ? ' found' : ' in focus'}</p>{projects.length > 3 && <div className="project-search"><label className="visually-hidden" htmlFor={searchId}>Search projects by name or technology</label><Icon name="search" /><input id={searchId} ref={search} type="search" placeholder="Search projects or technologies" value={query} onChange={event => { setQuery(event.target.value); setPage(1); }} /></div>}</div>
    <div className="project-grid" data-single={visible.length === 1} ref={list} tabIndex={-1} aria-label="Project results">{visible.map((project, index) => <ProjectCard key={project.id} project={project} index={(currentPage - 1) * PAGE_SIZE + index + 1} />)}</div>
    {visible.length === 0 && <div className="project-empty"><Icon name="search" /><h3>{query.trim() ? 'No matching projects.' : 'A little quiet here, for now.'}</h3><p>{query.trim() ? 'Try another project name or technology.' : 'Published projects will appear here.'}</p>{query && <button className="portfolio-button" type="button" onClick={() => { setQuery(''); setPage(1); search.current?.focus(); }}>Clear search</button>}</div>}
    {pageCount > 1 && <nav className="project-pagination" aria-label="Project pages"><button className="portfolio-button" type="button" disabled={currentPage === 1} onClick={() => navigate(currentPage - 1)}>Previous</button><p role="status">Page {number.format(currentPage)} of {number.format(pageCount)}</p><button className="portfolio-button" type="button" disabled={currentPage === pageCount} onClick={() => navigate(currentPage + 1)}>Next <Icon name="arrow-right" /></button></nav>}
  </section>;
}
