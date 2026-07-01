import { INSTAGRAM_URL, SITE_URL } from '../content/seoPages.js';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'Acariquara Tech',
    alternateName: 'AcariquaraTech',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo-512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}/og-acariquara-tech.png`,
    email: 'contato@acariquaratech.com',
    telephone: '+55-92-98429-2032',
    sameAs: [INSTAGRAM_URL],
    areaServed: [
      { '@type': 'City', name: 'Manaus' },
      { '@type': 'AdministrativeArea', name: 'Amazonas' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Manaus',
      addressRegion: 'AM',
      addressCountry: 'BR',
    },
    knowsAbout: ['Software sob medida', 'Inteligência artificial', 'Automação empresarial', 'Dashboards', 'Desenvolvimento web'],
  };
}

function breadcrumbSchema(path, page) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${path}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: page.title, item: `${SITE_URL}${path}` },
    ],
  };
}

export function homeSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema(),
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: 'Acariquara Tech',
        url: `${SITE_URL}/`,
        inLanguage: 'pt-BR',
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        name: 'Acariquara Tech | Software sob medida, IA e automação em Manaus',
        url: `${SITE_URL}/`,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}

export function pageSchema(path, page) {
  const url = `${SITE_URL}${path}`;
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: page.title,
      description: page.description,
      url,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': WEBSITE_ID },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      dateModified: page.updatedAt,
    },
    breadcrumbSchema(path, page),
  ];

  if (page.type === 'service') {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.title,
      description: page.description,
      url,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: { '@type': 'City', name: 'Manaus' },
      serviceType: page.serviceType,
    });
  }

  if (page.article) {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: page.title,
      description: page.description,
      image: `${SITE_URL}${page.image || '/og-acariquara-tech.png'}`,
      datePublished: page.publishedAt,
      dateModified: page.updatedAt,
      inLanguage: 'pt-BR',
      mainEntityOfPage: { '@id': `${url}#webpage` },
      author: { '@id': ORGANIZATION_ID },
      publisher: { '@id': ORGANIZATION_ID },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [organizationSchema(), { '@type': 'WebSite', '@id': WEBSITE_ID, name: 'Acariquara Tech', url: `${SITE_URL}/`, inLanguage: 'pt-BR' }, ...graph],
  };
}
