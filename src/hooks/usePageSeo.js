import { useEffect } from 'react';
import { SITE_URL } from '@/content/seoPages';

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
}

export default function usePageSeo({ title, description, path = '/', image = '/og-acariquara-tech.png', schema, robots = 'index, follow, max-image-preview:large' }) {
  useEffect(() => {
    const canonical = `${SITE_URL}${path === '/' ? '/' : path}`;
    document.documentElement.lang = 'pt-BR';
    document.title = title;
    setMeta('meta[name="description"]', { name: 'description', content: description });
    setMeta('meta[name="robots"]', { name: 'robots', content: robots });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    setMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'pt_BR' });
    setMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: 'Acariquara Tech' });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    setMeta('meta[property="og:type"]', { property: 'og:type', content: schema?.['@type'] === 'Article' ? 'article' : 'website' });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
    setMeta('meta[property="og:image"]', { property: 'og:image', content: `${SITE_URL}${image}` });
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: `${SITE_URL}${image}` });
    setMeta('meta[name="theme-color"]', { name: 'theme-color', content: '#1A1F2E' });
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = canonical;
    const oldSchema = document.head.querySelector('#page-schema');
    if (oldSchema) oldSchema.remove();
    if (schema) {
      const script = document.createElement('script');
      script.id = 'page-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [description, image, path, robots, schema, title]);
}
