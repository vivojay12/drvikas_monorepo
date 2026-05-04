import type { Location } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { LinkButton } from '../ui/LinkButton';
export function LocationSummary({ locations }: { locations: Location[] }) {
  return <section className="section muted"><div className="container location-layout"><div><SectionHeading eyebrow="Locations" title="Consultation access across Haryana and Delhi NCR" lead="The Hisar clinic is the primary listed centre, with appointment-led regional consultation access." /><LinkButton to="/locations" variant="secondary">View locations</LinkButton></div><table className="location-table"><thead><tr><th>City</th><th>Clinic / access</th><th>Hours</th></tr></thead><tbody>{locations.map((location) => <tr key={location.slug}><td>{location.city}</td><td>{location.name}</td><td>{location.hours}</td></tr>)}</tbody></table></div></section>;
}
