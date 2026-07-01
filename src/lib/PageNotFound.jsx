import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import Footer from '@/components/Footer';
import usePageSeo from '@/hooks/usePageSeo';

export default function PageNotFound() {
  const { pathname } = useLocation();

  usePageSeo({
    title: 'Página não encontrada | Acariquara Tech',
    description: 'O endereço informado não existe ou foi removido.',
    path: pathname,
    robots: 'noindex, nofollow',
  });

  return (
    <div className="public-page relative min-h-screen overflow-hidden text-slate-100">
      <main className="relative grid min-h-screen place-items-center px-5 py-16">
        <ParticleBackground />
        <div className="public-grain pointer-events-none fixed inset-0 z-[1]" aria-hidden="true" />
        <section className="public-cta-panel relative z-10 w-full max-w-4xl px-7 py-12 sm:px-14 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-[.24em] text-cyan-200">Erro // 404</p>
          <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h1 className="text-balance font-display text-5xl leading-[.95] tracking-[-.045em] text-white sm:text-7xl">Esta rota não leva a lugar algum.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">O endereço <span className="break-all font-mono text-sm text-cyan-200">{pathname}</span> não existe ou foi removido.</p>
            </div>
            <Compass className="hidden h-24 w-24 text-cyan-200/20 lg:block" aria-hidden="true" />
          </div>
          <Link to="/" className="public-button mt-10 w-fit"><ArrowLeft className="h-4 w-4" /> Voltar ao início</Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
