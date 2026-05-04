import { siteData } from '../data/site';
import type { InquiryPayload, SiteData } from '../types';
import { API_BASE_URL } from './env';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json() as Promise<T>;
}

export async function getSiteData(): Promise<SiteData> {
  try { return await request<SiteData>('/api/site'); }
  catch { return siteData; }
}

export async function submitInquiry(payload: InquiryPayload): Promise<{ id: string; status: string }> {
  return request('/api/inquiries', { method: 'POST', body: JSON.stringify(payload) });
}
