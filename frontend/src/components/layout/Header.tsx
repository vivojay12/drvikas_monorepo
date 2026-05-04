import { Link, NavLink } from 'react-router-dom';
import type { Service, SiteData } from '../../types';
import { Icon } from '../ui/Icon';
function ServicesMenu({ services }: { services: Service[] }) {
  return <details className="nav-dropdown"><summary>Services</summary><div className="dropdown-panel">{services.map((service) => <Link key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>)}</div></details>;
}
export function Header({ data }: { data: SiteData }) {
  return <header className="site-header"><div className="topbar"><span>Brain, spine, stroke and trauma care</span><a href={`tel:${data.doctor.phone}`}>{data.doctor.phone}</a></div><div className="nav-shell"><Link className="brand" to="/"><span className="brand-mark">BK</span><span><strong>Brain & Spine Neuro Centre</strong><small>{data.doctor.name}</small></span></Link><nav className="desktop-nav" aria-label="Main navigation"><NavLink to="/about">Profile</NavLink><ServicesMenu services={data.services} /><NavLink to="/locations">Locations</NavLink><NavLink to="/articles">Updates</NavLink><NavLink to="/reviews">Reviews</NavLink><NavLink to="/contact" className="nav-cta">Contact</NavLink></nav><details className="mobile-nav"><summary><Icon name="menu" /> Menu</summary><div><Link to="/about">Profile</Link><Link to="/services">Services</Link><Link to="/locations">Locations</Link><Link to="/articles">Updates</Link><Link to="/reviews">Reviews</Link><Link to="/contact">Contact</Link></div></details></div></header>;
}
