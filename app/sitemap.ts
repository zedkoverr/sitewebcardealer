import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://example.com';
  const routes = [
    '',
    '/stock',
    '/financement',
    '/reprise',
    '/contact',
    '/faq',
    '/prendre-rdv',
    '/admin',
    '/admin/vehicules',
    '/admin/leads',
    '/politique-confidentialite'
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date()
  }));
}
