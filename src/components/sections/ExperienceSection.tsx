import type { Education } from '../../features/education/types';
import type { Experience } from '../../features/experience/types';
import { SectionHeading } from './SectionHeading';

const dateFormatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
function formatDate(value: string) {
  const date = new Date(value.length === 7 ? `${value}-01` : value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}
function formatPeriod(start?: string, end?: string | null) {
  return [start?.trim() ? formatDate(start) : undefined, end === null ? 'Present' : end?.trim() ? formatDate(end) : undefined].filter(Boolean).join(' – ');
}

export function ExperienceSection({ experience, education }: { experience: readonly Experience[]; education: readonly Education[] }) {
  return <section className="content-section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
    <SectionHeading id="experience-title" index="05" label="Background" title="Learning. Building. Growing." summary="Experience and education along the way." />
    {experience.length > 0 && <div className="timeline-list" aria-label="Experience">{experience.map(item => {
      const details = [...(item.responsibilities ?? []), ...(item.achievements ?? [])].filter(detail => detail.trim());
      const period = formatPeriod(item.startDate, item.endDate);
      return <article className="timeline-entry" key={`work-${item.id}`}><div className="timeline-heading"><h3>{item.role}</h3><span>{item.organization}</span></div>{period && <p className="record-date">{period}</p>}{item.location?.trim() && <p className="record-meta">{item.location}</p>}{item.description?.trim() && <p>{item.description}</p>}{details.length > 0 && <ul>{details.map((detail, index) => <li key={`${item.id}-${index}`}>{detail}</li>)}</ul>}</article>;
    })}</div>}
    {education.length > 0 && <div className="timeline-list education-list" aria-label="Education">{education.map(item => {
      const achievements = item.achievements?.filter(detail => detail.trim()) ?? [];
      const period = formatPeriod(item.startDate, item.endDate);
      return <article className="timeline-entry" key={`education-${item.id}`}><div className="timeline-heading"><h3>{item.program}</h3><span>{item.institution}</span></div>{item.fieldOfStudy?.trim() && <p className="record-meta">{item.fieldOfStudy}</p>}{period && <p className="record-date">{period}</p>}{item.description?.trim() && <p>{item.description}</p>}{achievements.length > 0 && <ul>{achievements.map((detail, index) => <li key={`${item.id}-${index}`}>{detail}</li>)}</ul>}</article>;
    })}</div>}
  </section>;
}
