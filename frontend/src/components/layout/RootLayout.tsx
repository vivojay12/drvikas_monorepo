import type { SiteData } from '../../types';
import { Header } from './Header';
import { Footer } from './Footer';
export function RootLayout({ data, children }: { data: SiteData; children: any }) { return <><Header data={data} /><main>{children}</main><Footer data={data} /></>; }
