import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import Footer from '@/components/Footer';
import { pages } from '@/content/seoPages';
import usePageSeo from '@/hooks/usePageSeo';
import { pageSchema } from '@/lib/seoSchema';

const whatsapp = 'https://wa.me/5592984292032?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto.';
const navigation = [
  { href: '/servicos/software-sob-medida/', label: 'Serviços', match: '/servicos/' },
  { href: '/cases/estacionamento-prata/', label: 'Cases', match: '/cases/' },
  { href: '/insights/', label: 'Insights', match: '/insights/' },
  { href: '/sobre/', label: 'Sobre', match: '/sobre/' },
];

function Header({ pathname }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="public-header sticky top-0 z-50 border-b border-white/[.08]">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-7">
        <Link to="/" className="group flex items-center gap-3" aria-label="Acariquara Tech — início">
          <img src="/brand-mark.webp" width="42" height="42" alt="" className="h-10 w-10 rounded-xl ring-1 ring-cyan-200/15 transition group-hover:ring-cyan-200/40" />
          <span className="font-display text-sm tracking-[-.02em] text-white">Acariquara Tech</span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => {
            const active = pathname.startsWith(item.match);
            return <Link key={item.href} to={item.href} aria-current={active ? 'page' : undefined} className={`public-nav-link ${active ? 'is-active' : ''}`}>{item.label}</Link>;
          })}
          <Link to="/contato/" className="public-button public-button-compact ml-3">Iniciar conversa <ArrowUpRight className="h-4 w-4" /></Link>
        </nav>

        <button type="button" className="public-icon-button md:hidden" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Navegação mobile" className="border-t border-white/10 bg-[#111827]/95 px-5 py-5 backdrop-blur-2xl md:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navigation.map(item => <Link key={item.href} to={item.href} className="rounded-xl px-4 py-3 text-base font-medium text-slate-200 hover:bg-white/[.06]">{item.label}</Link>)}
            <Link to="/contato/" className="public-button mt-3 justify-center">Iniciar conversa <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default function PublicPage() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const page = pages[normalizedPath];
  const schema = useMemo(() => pageSchema(normalizedPath, page), [normalizedPath, page]);
  const documentTitle = page.title.includes('Acariquara Tech') ? page.title : `${page.title} | Acariquara Tech`;
  const isLegal = page.eyebrow === 'Legal';

  usePageSeo({ title: documentTitle, description: page.description, path: normalizedPath, image: page.imageWebp || page.image || '/og-acariquara-tech.png', schema });

  return (
    <div className="public-page relative min-h-screen overflow-x-hidden text-slate-100">
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <ParticleBackground />
      <div className="public-grain pointer-events-none fixed inset-0 z-[1]" aria-hidden="true" />
      <Header pathname={normalizedPath} />

      <main id="conteudo" className="relative z-10">
        <section className="relative overflow-hidden px-5 pb-24 pt-14 sm:px-7 sm:pb-32 sm:pt-20">
          <div className="public-hero-light absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
            <div>
              <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-xs text-slate-500">
                <Link to="/" className="inline-flex items-center gap-1.5 transition hover:text-cyan-200"><ArrowLeft className="h-3.5 w-3.5" /> Início</Link>
                <span aria-hidden="true">/</span>
                <span className="text-slate-300">{page.eyebrow}</span>
              </nav>
              <p className="mb-5 font-mono text-[.68rem] uppercase tracking-[.26em] text-cyan-200">{page.eyebrow} <span className="text-lime-300">// Manaus</span></p>
              <h1 className="max-w-5xl text-balance font-display text-[clamp(2.65rem,7vw,5.9rem)] leading-[.96] tracking-[-.045em] text-white">{page.title}</h1>
              <p className="mt-8 max-w-3xl text-pretty text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">{page.intro}</p>
              {!isLegal && (
                <div className="public-hero-actions mt-10 flex flex-col gap-3 sm:flex-row">
                  <Link to="/contato/" className="public-button justify-center sm:justify-start">Conversar sobre o projeto <ArrowUpRight className="h-4 w-4" /></Link>
                  <a href={whatsapp} className="public-button-secondary justify-center sm:justify-start"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
                </div>
              )}
            </div>

            <aside className="public-brief-panel">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="font-mono text-[.65rem] uppercase tracking-[.2em] text-slate-500">Contexto</span>
                <span className="h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_14px_rgba(190,242,100,.8)]" />
              </div>
              <dl className="mt-5 grid gap-5 text-sm">
                <div><dt className="text-slate-500">Atuação</dt><dd className="mt-1 flex items-center gap-2 text-slate-100"><MapPin className="h-4 w-4 text-cyan-300" /> Manaus e projetos remotos</dd></div>
                <div><dt className="text-slate-500">Método</dt><dd className="mt-1 text-slate-100">Diagnóstico → escopo → entrega</dd></div>
                <div><dt className="text-slate-500">Atualização</dt><dd className="mt-1 font-mono text-xs text-slate-300">{page.updatedAt.split('-').reverse().join('.')}</dd></div>
              </dl>
            </aside>
          </div>
        </section>

        {page.image && (
          <figure className="relative mx-auto max-w-7xl px-5 pb-10 sm:px-7 sm:pb-16">
            <div className="public-media-frame">
              <picture>
                {page.imageWebp && <source srcSet={page.imageWebp} type="image/webp" />}
                <img src={page.image} alt={page.imageAlt} width={page.imageWidth} height={page.imageHeight} decoding="async" className="h-auto w-full" />
              </picture>
            </div>
            <figcaption className="mt-4 flex items-center gap-3 font-mono text-[.65rem] uppercase tracking-[.14em] text-slate-500"><span className="h-px w-8 bg-cyan-300/50" /> Interface apresentada no portfólio</figcaption>
          </figure>
        )}

        <article className="relative mx-auto max-w-7xl px-5 py-16 sm:px-7 sm:py-24">
          <div className="mb-14 grid gap-4 border-b border-white/10 pb-8 md:grid-cols-[12rem_1fr]">
            <p className="font-mono text-xs uppercase tracking-[.2em] text-cyan-200">Em detalhes</p>
            <p className="max-w-2xl text-pretty text-lg leading-8 text-slate-400">Critérios, escopo e decisões explicados sem promessas artificiais.</p>
          </div>

          <div className="grid gap-5">
            {page.sections.map((section, index) => (
              <section key={section.title} className="public-section group grid gap-7 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-[9rem_minmax(0,1fr)] lg:gap-12">
                <div>
                  <span className="font-mono text-3xl tracking-[-.08em] text-cyan-200/35 transition group-hover:text-cyan-200">{String(index + 1).padStart(2, '0')}</span>
                  <div className="mt-4 h-px w-12 bg-gradient-to-r from-cyan-300/70 to-transparent" />
                </div>
                <div>
                  <h2 className="max-w-3xl text-balance font-display text-2xl leading-tight tracking-[-.025em] text-white sm:text-3xl">{section.title}</h2>
                  <p className="mt-5 max-w-3xl text-pretty leading-8 text-slate-300">{section.text}</p>
                  {section.items && (
                    <ul className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                      {section.items.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center border border-cyan-300/30 bg-cyan-300/[.06] text-cyan-200"><Check className="h-3 w-3" /></span>{item}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </article>

        {!isLegal && (
          <section className="relative mx-auto max-w-7xl px-5 pb-20 sm:px-7 sm:pb-28">
            <div className="public-cta-panel grid gap-10 px-7 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-[.68rem] uppercase tracking-[.24em] text-cyan-200">Próximo passo</p>
                <h2 className="mt-5 max-w-3xl text-balance font-display text-3xl leading-tight tracking-[-.035em] text-white sm:text-5xl">Vamos entender o problema antes de escolher a tecnologia.</h2>
                <p className="mt-5 max-w-2xl leading-7 text-slate-300">Conte como a operação funciona hoje. A primeira conversa serve para delimitar contexto, riscos e viabilidade.</p>
              </div>
              <Link to="/contato/" className="public-button h-fit justify-center">Iniciar conversa <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </section>
        )}

        {page.related?.length > 0 && (
          <section className="relative border-t border-white/[.08] bg-[#111827]/50 px-5 py-16 backdrop-blur-sm sm:px-7 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div><p className="font-mono text-[.68rem] uppercase tracking-[.22em] text-cyan-200">Continue</p><h2 className="mt-3 font-display text-2xl text-white sm:text-3xl">Próximas leituras</h2></div>
                <p className="text-sm text-slate-500">Explore serviços, cases e critérios relacionados.</p>
              </div>
              <div className="mt-9 grid gap-3 md:grid-cols-2">
                {page.related.map(([href, label]) => <Link key={href} to={href} className="public-related-link"><span>{label}</span><ArrowUpRight className="h-4 w-4" /></Link>)}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
