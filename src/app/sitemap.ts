import type { MetadataRoute } from 'next';
import { getDocuments } from 'outstatic/server';

const BASE_URL = 'https://www.utahdevco.com';
const SITE_UPDATED = new Date('2026-12-04T00:00:00.000Z');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/ai-readiness`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE_URL}/how-it-works`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.95 },
    {
      url: `${BASE_URL}/integrations/quickbooks-ai`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/integrations/servicetitan-ai`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/integrations/netsuite-erp-pdf-ai`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/industries/home-services`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/industries/wholesale-distribution`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/utah-custom-software-comparison`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    { url: `${BASE_URL}/guides`, lastModified: SITE_UPDATED, changeFrequency: 'weekly', priority: 0.85 },
    {
      url: `${BASE_URL}/guides/beyond-chatgpt-logins`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/free-ai-audit-utah`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/vibe-coded-ai-vs-production-engineering`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/automating-bank-portals-without-apis`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/automated-payouts-and-payment-reconciliation`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/replacing-expensive-saas-with-custom-workflows`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];

  const portfolioProjects = await getDocuments('portfolio-projects', ['slug', 'publishedAt']);
  const workRoutes: MetadataRoute.Sitemap = portfolioProjects
    .filter((doc) => typeof doc.slug === 'string' && doc.slug.length > 0)
    .map((doc) => ({
      url: `${BASE_URL}/work/${doc.slug}`,
      lastModified: doc.publishedAt ? new Date(doc.publishedAt as string) : SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    }));

  return [...staticRoutes, ...workRoutes];
}
