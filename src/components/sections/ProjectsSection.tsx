import type { Project } from '../../features/projects/types';
import { isSafeExternalHref } from '../../features/shared/links';
import { SectionHeading } from './SectionHeading';

export function ProjectCard({ project }: { project: Project }) {
  const links = project.links?.filter((link) => link.label.trim() && isSafeExternalHref(link.href)) ?? [];
  const technologies = project.technologies?.filter((item) => item.trim()) ?? [];
  const tags = project.tags?.filter((item) => item.trim()) ?? [];
  const longDescriptionParagraphs = (project.longDescription ?? '').split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
  return (
    <article className={`project-card${project.featured ? ' project-card-featured' : ''}`}>
      {project.coverImage?.src.trim() && project.coverImage.alt.trim() && <img className="project-cover" src={project.coverImage.src} alt={project.coverImage.alt} width={project.coverImage.width} height={project.coverImage.height} loading="lazy" />}
      <div className="project-card-body">
        {project.featured && <p className="project-kicker">Featured</p>}
        <h3>{project.title}</h3>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        {project.role && <p className="record-meta">Role: {project.role}</p>}
        <p className="project-description">{project.shortDescription}</p>
        {longDescriptionParagraphs.map((paragraph, index) => <p className="project-description" key={`${index}-${paragraph}`}>{paragraph}</p>)}
        {project.contributions && project.contributions.length > 0 && <section className="project-detail-group" aria-label="Key Contributions"><h4>Key Contributions</h4><ul className="project-detail-list">{project.contributions.map(({ label, description }) => <li key={label}><strong>{label}:</strong> {description}</li>)}</ul></section>}
        {project.technicalHighlights && project.technicalHighlights.length > 0 && <section className="project-detail-group" aria-label="Technical Highlights"><h4>Technical Highlights</h4><ul className="project-detail-list">{project.technicalHighlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></section>}
        {(technologies.length > 0 || tags.length > 0) && <ul className="content-tags" aria-label="Project technologies and tags">{[...technologies, ...tags].map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>}
        {links.length > 0 && <ul className="project-links">{links.map((link) => <li key={link.id}><a href={link.href} target={link.target === 'new-tab' ? '_blank' : undefined} rel={link.target === 'new-tab' ? 'noopener noreferrer' : undefined}>{link.label}{link.target === 'new-tab' && <span className="visually-hidden"> (opens in a new tab)</span>}</a></li>)}</ul>}
      </div>
    </article>
  );
}

export function ProjectsSection({ projects }: { projects: readonly Project[] }) {
  return <section className="content-section" id="projects" aria-labelledby="projects-title"><SectionHeading id="projects-title" index="03" label="Selected work" title="Projects" /><div className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div></section>;
}
