import { ArrowUpRight, Instagram } from 'lucide-react';
import { INSTAGRAM_URL, serviceLinks } from '@/content/seoPages';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[.08] bg-[#111827]/70 px-5 pb-8 pt-14 backdrop-blur-xl sm:px-7">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/[.08] pb-12 md:grid-cols-[1.3fr_.8fr_.8fr]">
          <div>
            <p className="font-display text-lg text-white">Acariquara Tech</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">Engenharia de software, inteligência artificial e automação desenvolvidas em Manaus para operações que precisam de mais clareza e controle.</p>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
              <Instagram className="h-4 w-4" /> @acariquaratech <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <nav aria-label="Serviços do rodapé">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[.18em] text-slate-500">Serviços</p>
            {serviceLinks.slice(0, 4).map(([href, label]) => <a className="mb-3 block text-sm text-slate-300 transition hover:translate-x-1 hover:text-cyan-200" key={href} href={href}>{label}</a>)}
          </nav>

          <nav aria-label="Links institucionais">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[.18em] text-slate-500">Institucional</p>
            <a className="mb-3 block text-sm text-slate-300 hover:text-cyan-200" href="/sobre/">Sobre</a>
            <a className="mb-3 block text-sm text-slate-300 hover:text-cyan-200" href="/contato/">Contato</a>
            <a className="mb-3 block text-sm text-slate-300 hover:text-cyan-200" href="/privacidade/">Privacidade</a>
            <a className="block text-sm text-slate-300 hover:text-cyan-200" href="/termos/">Termos de uso</a>
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Acariquara Tech. Manaus, Amazonas.</p>
          <a href="mailto:contato@acariquaratech.com" className="hover:text-slate-200">contato@acariquaratech.com</a>
        </div>
      </div>
    </footer>
  );
}
