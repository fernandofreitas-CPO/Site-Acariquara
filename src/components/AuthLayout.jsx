import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import Footer from '@/components/Footer';

export default function AuthLayout({ icon: Icon, title, subtitle, footer, children }) {
  useEffect(() => {
    let robots = document.head.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'noindex, nofollow';
  }, []);

  return (
    <div className="public-page relative min-h-screen overflow-hidden text-slate-100">
      <main className="relative flex min-h-screen items-center justify-center px-4 py-16">
        <ParticleBackground />
        <div className="public-grain pointer-events-none fixed inset-0 z-[1]" aria-hidden="true" />
        <div className="relative z-10 w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-200"><ArrowLeft className="h-4 w-4" /> Voltar ao site</Link>
          <section className="rounded-[1.5rem_.5rem_1.5rem_.5rem] border border-cyan-200/15 bg-[#111827]/90 p-7 shadow-[0_35px_90px_-55px_rgba(0,180,216,.8)] backdrop-blur-2xl sm:p-9">
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-3">
                <img src="/brand-mark.webp" width="40" height="40" alt="" className="h-10 w-10 rounded-xl ring-1 ring-cyan-200/20" />
                <span className="font-display text-sm text-white">Acariquara Tech</span>
              </div>
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg border border-cyan-200/20 bg-cyan-300/[.07] text-cyan-200"><Icon className="h-5 w-5" aria-hidden="true" /></div>
              <h1 className="text-balance font-display text-3xl leading-tight tracking-[-.03em] text-white">{title}</h1>
              {subtitle && <p className="mt-3 leading-6 text-slate-400">{subtitle}</p>}
            </div>
            {children}
          </section>
          {footer && <p className="mt-6 text-center text-sm text-slate-400">{footer}</p>}
        </div>
      </main>
      <Footer />
    </div>
  );
}
