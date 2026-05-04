import type { Service } from '../../types';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../ui/SectionHeading';
import { Icon } from '../ui/Icon';
export function ServicesOverview({ services }: { services: Service[] }) {
  return <section className="section"><div className="container"><SectionHeading eyebrow="Focus areas" title="Brain, spine, and neurological services" lead="Care pathways are organized around symptoms, diagnosis, surgical need, and follow-up clarity." /><div className="service-list">{services.slice(0, 8).map((service) => <Link key={service.slug} to={`/services/${service.slug}`} className="service-row"><span><strong>{service.title}</strong><small>{service.summary}</small></span><Icon name="arrow" /></Link>)}</div><div className="section-action"><Link className="text-link" to="/services">View all services</Link></div></div></section>;
}
