import type { Service } from '../../types';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../ui/SectionHeading';
export function CareAreas({ services }: { services: Service[] }) {
  const groups = [ ['Brain care', services.filter((s) => ['brain-tumor-treatment','brain-aneurysm-treatment','brain-hemorrhage-treatment','head-injury-treatment'].includes(s.slug))], ['Spine care', services.filter((s) => ['neck-pain-treatment','back-pain-treatment','spine-tumor-treatment','lumbar-spine-surgery'].includes(s.slug))], ['Neurological symptoms', services.filter((s) => ['headache-treatment','migraine-treatment','bells-palsy-treatment','stroke-paralysis-treatment','deep-brain-stimulation'].includes(s.slug))] ] as const;
  return <section className="section"><div className="container"><SectionHeading eyebrow="Specializations" title="Clear pathways by condition" lead="Each care area provides symptoms to watch, consultation flow, and treatment planning details." /><div className="columns">{groups.map(([title, items]) => <div className="column" key={title}><h3>{title}</h3>{items.map((service) => <Link key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>)}</div>)}</div></div></section>;
}
