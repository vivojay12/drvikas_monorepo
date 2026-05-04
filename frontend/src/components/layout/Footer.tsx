import { Link } from 'react-router-dom';
import type { SiteData } from '../../types';
import { Icon } from '../ui/Icon';
export function Footer({ data }: { data: SiteData }) {
  return <footer className="footer"><div className="container footer-grid"><div><h2>Brain & Spine Neuro Centre</h2><p>{data.doctor.name}</p><p>{data.doctor.title}</p></div><div><h3>Contact</h3><a href={`tel:${data.doctor.phone}`}><Icon name="phone" /> {data.doctor.phone}</a><a href={`mailto:${data.doctor.email}`}><Icon name="mail" /> {data.doctor.email}</a></div><div><h3>Primary clinic</h3><p>{data.doctor.primaryAddress}</p><p>Monday to Sunday, 10:00 AM to 7:00 PM</p></div><div><h3>Important links</h3><Link to="/services">Services</Link><Link to="/contact">Request consultation</Link><a href={data.doctor.practoUrl} target="_blank" rel="noreferrer">Practo profile</a></div></div><div className="footer-base"><span>© Brain & Spine Neuro Centre</span><span>Medical information is for consultation support and is not emergency advice.</span></div></footer>;
}
