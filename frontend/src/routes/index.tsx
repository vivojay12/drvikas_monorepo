import { Route, Routes } from 'react-router-dom';
import { useSiteData } from '../hooks/useSiteData';
import { RootLayout } from '../components';
import { HomePage, AboutPage, ServicesPage, ServicePage, LocationsPage, ArticlesPage, ArticlePage, ReviewsPage, ContactPage, PractoPage, NotFoundPage } from './pages';
export function AppRoutes() {
  const { data } = useSiteData();
  return <RootLayout data={data}><Routes><Route path="/" element={<HomePage data={data} />} /><Route path="/about" element={<AboutPage data={data} />} /><Route path="/services" element={<ServicesPage data={data} />} /><Route path="/services/:slug" element={<ServicePage data={data} />} /><Route path="/locations" element={<LocationsPage data={data} />} /><Route path="/articles" element={<ArticlesPage data={data} />} /><Route path="/articles/:slug" element={<ArticlePage data={data} />} /><Route path="/reviews" element={<ReviewsPage data={data} />} /><Route path="/contact" element={<ContactPage data={data} />} /><Route path="/practo" element={<PractoPage data={data} />} /><Route path="/:legacySlug" element={<ServicePage data={data} legacy />} /><Route path="*" element={<NotFoundPage />} /></Routes></RootLayout>;
}
