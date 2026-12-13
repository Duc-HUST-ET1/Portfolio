type SectionHeadingProps = { id: string; index: string; label: string; title: string; summary?: string };

export function SectionHeading({ id, index, label, title, summary }: SectionHeadingProps) {
  return <div className="section-heading-row"><div><p className="section-index"><span>{index}</span>{label}</p><h2 className="section-heading" id={id}>{title}</h2></div>{summary && <p className="section-summary">{summary}</p>}</div>;
}
