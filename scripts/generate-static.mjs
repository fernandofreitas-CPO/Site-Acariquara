import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { caseLinks, homeSeo, INSTAGRAM_URL, pages, serviceLinks, SITE_UPDATED_AT, SITE_URL } from '../src/content/seoPages.js';
import { homeSchema, pageSchema } from '../src/lib/seoSchema.js';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(projectRoot, 'dist');
const baseTemplate = await readFile(join(dist, 'index.html'), 'utf8');

const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
}[character]));

function layout(content) {
  const navigation = [
    ['/servicos/software-sob-medida/', 'Serviços'], ['/cases/estacionamento-prata/', 'Cases'],
    ['/insights/', 'Insights'], ['/sobre/', 'Sobre'], ['/contato/', 'Contato'],
  ];
  return `<div class="ssg">
    <a class="skip" href="#conteudo-estatico">Pular para o conteúdo</a>
    <header><a class="brand" href="/"><img src="/brand-mark.webp" width="42" height="42" alt=""><span>Acariquara Tech</span></a><nav aria-label="Navegação principal">${navigation.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}</nav></header>
    <main id="conteudo-estatico">${content}</main>
    <footer>
      <div class="footer-grid">
        <div><strong>Acariquara Tech</strong><p>Engenharia de software, inteligência artificial e automação desenvolvidas em Manaus para operações que precisam de mais clareza e controle.</p><p><a href="${INSTAGRAM_URL}">@acariquaratech ↗</a></p></div>
        <nav aria-label="Serviços do rodapé"><b>Serviços</b>${serviceLinks.slice(0, 4).map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}</nav>
        <nav aria-label="Links institucionais"><b>Institucional</b><a href="/sobre/">Sobre</a><a href="/contato/">Contato</a><a href="/privacidade/">Privacidade</a><a href="/termos/">Termos de uso</a></nav>
      </div>
      <div class="footer-bottom"><span>© 2026 Acariquara Tech. Manaus, Amazonas.</span><a href="mailto:contato@acariquaratech.com">contato@acariquaratech.com</a></div>
    </footer>
  </div>`;
}

function renderPage(page) {
  const sections = page.sections.map(section => `<section><h2>${escapeHtml(section.title)}</h2><p>${escapeHtml(section.text)}</p>${section.items ? `<ul>${section.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}</section>`).join('');
  const related = page.related?.length ? `<aside><h2>Continue explorando</h2><div class="links">${page.related.map(([href, label]) => `<a href="${href}">${escapeHtml(label)} →</a>`).join('')}</div></aside>` : '';
  const image = page.image ? `<figure><picture>${page.imageWebp ? `<source srcset="${escapeHtml(page.imageWebp)}" type="image/webp">` : ''}<img src="${escapeHtml(page.image)}" alt="${escapeHtml(page.imageAlt)}" width="${page.imageWidth || ''}" height="${page.imageHeight || ''}" decoding="async"></picture><figcaption>Imagem do produto apresentada no portfólio da Acariquara Tech.</figcaption></figure>` : '';
  return layout(`<article><div class="hero"><p class="eyebrow">${escapeHtml(page.eyebrow)} // Manaus</p><h1>${escapeHtml(page.title)}</h1><p class="intro">${escapeHtml(page.intro)}</p>${page.eyebrow === 'Legal' ? '' : '<p><a class="cta" href="/contato/">Conversar sobre um projeto</a></p>'}</div>${image}<div class="sections">${sections}</div>${related}</article>`);
}

function renderHome() {
  const services = serviceLinks.map(([href, label]) => `<a href="${href}"><h2>${escapeHtml(label)}</h2><p>Conheça esta solução da Acariquara Tech.</p></a>`).join('');
  const cases = caseLinks.map(([href, label]) => `<a href="${href}">${escapeHtml(label)} →</a>`).join('');
  return layout(`<article><div class="hero"><p class="eyebrow">Software, IA e automação em Manaus</p><h1>Software sob medida, IA e automação para operações mais eficientes.</h1><p class="intro">A Acariquara Tech é uma empresa de tecnologia de Manaus que desenvolve software sob medida, automações e soluções de inteligência artificial para reduzir trabalho manual, integrar operações e melhorar decisões empresariais.</p><p><a class="cta" href="/contato/">Fale com a equipe</a></p></div><section><h2>Soluções para empresas</h2><div class="cards">${services}</div></section><section><h2>Cases publicados</h2><div class="links">${cases}</div></section><section><h2>Engenharia orientada por evidências</h2><p>Mapeamos o processo atual, definimos uma linha de base e documentamos o escopo antes de medir resultados. Não publicamos métricas sem período, método e fonte.</p></section><section><h2>Perguntas frequentes</h2><h3>Como solicito um orçamento?</h3><p>Envie o contexto pelo WhatsApp ou e-mail. A equipe prepara uma proposta personalizada após avaliar o processo, os usuários e as integrações.</p><h3>Vocês integram com sistemas existentes?</h3><p>Sim. Avaliamos APIs, permissões, qualidade dos dados e limites de cada ERP, CRM ou plataforma antes de definir a integração.</p><h3>Qual é o prazo para iniciar?</h3><p>O prazo é definido após o diagnóstico do escopo e a confirmação da disponibilidade da equipe.</p></section></article>`);
}

const staticCss = `<style>
  .ssg{min-height:100vh;background:#1a1f2e;color:#eef8fb;font-family:Inter,system-ui,sans-serif;line-height:1.65}.ssg *{box-sizing:border-box}.ssg a{color:inherit}.ssg .skip{position:absolute;left:-9999px}.ssg .skip:focus{left:16px;top:16px;z-index:5;background:#8ee9f5;color:#07101d;padding:10px}.ssg header{height:72px;display:flex;align-items:center;justify-content:space-between;max-width:1280px;margin:auto;padding:0 28px;border-bottom:1px solid #ffffff16;background:#141927d9}.ssg .brand{display:flex;align-items:center;gap:12px;text-decoration:none;font-weight:700}.ssg .brand img{border-radius:11px}.ssg header nav{display:flex;gap:24px}.ssg nav a{text-decoration:none;color:#c4d0d9}.ssg main{max-width:1120px;margin:auto;padding:0 28px}.ssg .hero{padding:100px 0 86px}.ssg .eyebrow{text-transform:uppercase;letter-spacing:.22em;color:#8ee9f5;font-size:11px}.ssg h1{font-size:clamp(42px,7vw,82px);letter-spacing:-.045em;line-height:.98;max-width:990px;margin:20px 0 28px}.ssg h2{line-height:1.2}.ssg .intro{max-width:780px;font-size:20px;color:#c8d4dc}.ssg .cta{display:inline-flex;min-height:48px;align-items:center;margin-top:20px;padding:14px 20px;border:1px solid #baf3fa;border-radius:10px;background:#8ee9f5 linear-gradient(105deg,#8ee9f5,#b8f3d2);color:#06131d;text-decoration:none;font-weight:700}.ssg section,.ssg aside{border:1px solid #94d3de22;background:linear-gradient(115deg,#182233dd,#0c131fa8);border-radius:7px 22px 7px 7px;padding:34px;margin:0 0 18px}.ssg section p,.ssg li{color:#cbd5e1}.ssg ul{columns:2;padding-left:22px}.ssg .cards{display:grid;grid-template-columns:1fr 1fr;gap:14px}.ssg .cards>a,.ssg .links>a{display:block;border-bottom:1px solid #94d3de2a;padding:18px;text-decoration:none}.ssg .links{display:grid;grid-template-columns:1fr 1fr;gap:12px}.ssg figure{margin:0 0 55px}.ssg figure img{width:100%;height:auto;border-radius:10px 28px 10px 10px;border:1px solid #94d3de35}.ssg figcaption{color:#8292a3;font-size:13px}.ssg footer{max-width:1280px;margin:70px auto 0;padding:48px 28px 28px;border-top:1px solid #ffffff18;color:#9cabb9}.ssg .footer-grid{display:grid;grid-template-columns:1.3fr .8fr .8fr;gap:40px;padding-bottom:44px;border-bottom:1px solid #ffffff18}.ssg .footer-grid strong{color:#fff}.ssg .footer-grid p{max-width:450px}.ssg .footer-grid nav{display:grid;align-content:start;gap:10px}.ssg .footer-grid nav b{text-transform:uppercase;letter-spacing:.18em;font-size:11px;color:#66758a;margin-bottom:4px}.ssg .footer-grid nav a{text-decoration:none;color:#cbd5e1;font-size:14px}.ssg .footer-bottom{display:flex;justify-content:space-between;gap:20px;padding-top:26px;font-size:12px;color:#66758a}@media(max-width:700px){.ssg header nav{display:none}.ssg .cards,.ssg .links,.ssg .footer-grid{grid-template-columns:1fr}.ssg ul{columns:1}.ssg .hero{padding:68px 0 54px}.ssg .footer-bottom{flex-direction:column}}
</style>`;

function withMetadata(template, { path, title, description, image = '/og-acariquara-tech.png', schema, robots = 'index, follow, max-image-preview:large' }) {
  const canonical = `${SITE_URL}${path}`;
  const fullTitle = title.includes('Acariquara Tech') ? title : `${title} | Acariquara Tech`;
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(fullTitle)}</title>`)
    .replace(/\s*<meta name="description"[^>]*>/g, '')
    .replace(/\s*<meta name="robots"[^>]*>/g, '')
    .replace(/\s*<link rel="canonical"[^>]*>/g, '');
  const schemaTag = schema ? `<script id="page-schema" type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>` : '';
  const tags = `
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="robots" content="${robots}">
    <link rel="canonical" href="${canonical}">
    <meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Acariquara Tech"><meta property="og:type" content="${schema?.['@graph']?.some(item => item['@type'] === 'Article') ? 'article' : 'website'}">
    <meta property="og:title" content="${escapeHtml(fullTitle)}"><meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${canonical}"><meta property="og:image" content="${SITE_URL}${image}">
    <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(fullTitle)}"><meta name="twitter:description" content="${escapeHtml(description)}"><meta name="twitter:image" content="${SITE_URL}${image}">
    ${schemaTag}${staticCss}`;
  return html.replace('</head>', `${tags}</head>`);
}

async function writeRoute(path, html) {
  const output = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html);
}

let home = withMetadata(baseTemplate, { path: '/', ...homeSeo, schema: homeSchema() });
home = home.replace('<div id="root"></div>', `<div id="ssg-root">${renderHome()}</div><div id="root"></div>`);
await writeRoute('/', home);

for (const [path, page] of Object.entries(pages)) {
  let html = withMetadata(baseTemplate, { path, title: page.title, description: page.description, image: page.imageWebp || page.image, schema: pageSchema(path, page) });
  html = html.replace('<div id="root"></div>', `<div id="ssg-root">${renderPage(page)}</div><div id="root"></div>`);
  await writeRoute(path, html);
}

for (const path of ['/login/', '/register/', '/forgot-password/', '/reset-password/']) {
  const html = withMetadata(baseTemplate, { path, title: 'Área restrita | Acariquara Tech', description: 'Acesso restrito da Acariquara Tech.', schema: null, robots: 'noindex, nofollow' });
  await writeRoute(path, html);
}

const notFoundContent = layout('<article><div class="hero"><p class="eyebrow">Erro 404</p><h1>Página não encontrada</h1><p class="intro">O endereço informado não existe ou foi removido.</p><p><a class="cta" href="/">Voltar ao início</a></p></div></article>');
let notFound = withMetadata(baseTemplate, { path: '/404.html', title: 'Página não encontrada | Acariquara Tech', description: 'A página solicitada não foi encontrada.', schema: null, robots: 'noindex, nofollow' });
notFound = notFound.replace('<div id="root"></div>', `<div id="ssg-root">${notFoundContent}</div><div id="root"></div>`);
await writeFile(join(dist, '404.html'), notFound);

const sitemapUrls = ['/', ...Object.keys(pages)].map(path => `  <url><loc>${SITE_URL}${path}</loc><lastmod>${pages[path]?.updatedAt || SITE_UPDATED_AT}</lastmod></url>`).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
await writeFile(join(dist, 'sitemap.xml'), sitemap);

console.log(`Generated ${Object.keys(pages).length + 6} static HTML routes and sitemap.xml`);
