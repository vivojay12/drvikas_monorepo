interface Props { eyebrow?: string; title: string; lead?: string; align?: 'left' | 'center'; }
export function SectionHeading({ eyebrow, title, lead, align = 'left' }: Props) {
  return <div className={`section-heading ${align === 'center' ? 'center' : ''}`}>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{lead && <p className="lead">{lead}</p>}</div>;
}
