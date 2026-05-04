import type { SiteData } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { Icon } from '../ui/Icon';
export function ProfileCredentials({ data }: { data: SiteData }) {
  return <section className="section muted"><div className="container split"><div><SectionHeading eyebrow="Profile" title="Senior neurosurgery expertise with structured patient guidance" lead="The practice emphasizes diagnosis clarity, surgical judgment, and transparent next steps for complex neurological conditions." /><ul className="check-list">{data.credentials.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul></div><div className="credential-box"><h3>Professional memberships</h3>{data.memberships.map((item) => <p key={item}>{item}</p>)}</div></div></section>;
}
