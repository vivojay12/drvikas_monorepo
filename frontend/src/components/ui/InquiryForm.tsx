import { useState } from 'react';
import type { InquiryPayload, Location, Service } from '../../types';
import { submitInquiry } from '../../lib/api';
interface Props { locations: Location[]; services: Service[]; }
const initial: InquiryPayload = { name: '', phone: '', email: '', concern: '', preferredLocation: 'hisar', message: '' };
export function InquiryForm({ locations, services }: Props) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const change = (key: keyof InquiryPayload) => (event: any) => setForm({ ...form, [key]: event.target.value });
  const onSubmit = async (event: any) => {
    event.preventDefault();
    setStatus('sending');
    try { await submitInquiry(form); setStatus('sent'); setForm(initial); }
    catch { setStatus('error'); }
  };
  return <form className="inquiry" onSubmit={onSubmit}>
    <div className="field"><label htmlFor="name">Full name</label><input id="name" value={form.name} onChange={change('name')} required /></div>
    <div className="field"><label htmlFor="phone">Phone</label><input id="phone" value={form.phone} onChange={change('phone')} required /></div>
    <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" value={form.email} onChange={change('email')} /></div>
    <div className="field"><label htmlFor="location">Preferred location</label><select id="location" value={form.preferredLocation} onChange={change('preferredLocation')}>{locations.map((location) => <option key={location.slug} value={location.slug}>{location.city}</option>)}</select></div>
    <div className="field"><label htmlFor="concern">Care area</label><select id="concern" value={form.concern} onChange={change('concern')} required><option value="">Select a care area</option>{services.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}</select></div>
    <div className="field full"><label htmlFor="message">Message</label><textarea id="message" value={form.message} onChange={change('message')} rows={4} /></div>
    <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Request consultation'}</button>
    {status === 'sent' && <p className="form-note success">Your inquiry has been received. The clinic can follow up using the details provided.</p>}
    {status === 'error' && <p className="form-note error">The form could not submit online. Please call +91-9215151260.</p>}
  </form>;
}
