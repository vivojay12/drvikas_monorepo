import type { SiteData } from '../../types';
import { InquiryForm } from '../ui/InquiryForm';
import { SectionHeading } from '../ui/SectionHeading';
import { Icon } from '../ui/Icon';
export function ContactCta({ data }: { data: SiteData }) {
  return <section className="section contact-section" id="contact"><div className="container contact-grid"><div><SectionHeading eyebrow="Contact" title="Request a consultation" lead="Share the care area and preferred location. For emergencies such as sudden weakness, seizure, severe head injury, or sudden severe headache, seek emergency care immediately." /><div className="contact-lines"><a href={`tel:${data.doctor.phone}`}><Icon name="phone" />{data.doctor.phone}</a><a href={`mailto:${data.doctor.email}`}><Icon name="mail" />{data.doctor.email}</a><p><Icon name="map" />{data.doctor.primaryAddress}</p></div></div><InquiryForm locations={data.locations} services={data.services} /></div></section>;
}
