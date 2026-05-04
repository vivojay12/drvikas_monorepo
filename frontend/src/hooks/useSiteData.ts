import { useEffect, useState } from 'react';
import { siteData } from '../data/site';
import { getSiteData } from '../lib/api';
import type { SiteData } from '../types';

export function useSiteData() {
  const [data, setData] = useState<SiteData>(siteData);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    getSiteData().then((payload) => { if (active) setData(payload); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { data, loading };
}
