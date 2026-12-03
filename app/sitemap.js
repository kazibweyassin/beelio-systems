import { getAllSlugs } from '@/lib/blog';
import { SITE_URL } from '@/lib/seo';

export default function sitemap() {
  const blogPosts = getAllSlugs().map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
  }));

  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/services` },
    { url: `${SITE_URL}/portfolio` },
    { url: `${SITE_URL}/pricing` },
    { url: `${SITE_URL}/growth` },
    { url: `${SITE_URL}/how-it-works` },
    { url: `${SITE_URL}/industries` },
    { url: `${SITE_URL}/results` },
    { url: `${SITE_URL}/why-beelio-global` },
    { url: `${SITE_URL}/contact` },
    { url: `${SITE_URL}/blog` },
    ...blogPosts,
  ];
}