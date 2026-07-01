import { Link } from 'react-router-dom';
import { ArrowRight, Bot, ChartNoAxesCombined, Code2, Workflow } from 'lucide-react';
import { caseLinks, serviceLinks } from '@/content/seoPages';

const featured = [
  { href: serviceLinks[0][0], title: serviceLinks[0][1], text: 'Sistemas e integrações projetados para as regras da sua operação.', icon: Code2 },
  { href: serviceLinks[1][0], title: serviceLinks[1][1], text: 'Agentes e fluxos assistidos por IA com supervisão e critérios de qualidade.', icon: Bot },
  { href: serviceLinks[2][0], title: serviceLinks[2][1], text: 'Processos, CRM e WhatsApp conectados para reduzir trabalho manual.', icon: Workflow },
  { href: serviceLinks[3][0], title: serviceLinks[3][1], text: 'Indicadores confiáveis para acompanhar operações e apoiar decisões.', icon: ChartNoAxesCombined },
];

export default function SeoDiscoverySection() {
  return (
    <section id="services" className="relative z-20 border-y border-white/5 bg-[#07101d] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[.22em] text-cyan-300">// Serviços de tecnologia em Manaus</p>
        <h2 className="mt-4 max-w-4xl font-display text-3xl leading-tight sm:text-5xl">Software, IA e automação conectados ao resultado da operação.</h2>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">A Acariquara Tech é uma empresa de tecnologia de Manaus que desenvolve software sob medida, automações e soluções de inteligência artificial para reduzir trabalho manual, integrar operações e melhorar decisões empresariais.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featured.map(({ href, title, text, icon: Icon }) => (
            <Link key={href} to={href} className="group rounded-2xl border border-white/10 bg-white/[.025] p-7 transition hover:border-cyan-300/40">
              <Icon className="h-7 w-7 text-cyan-300" />
              <h3 className="mt-5 font-display text-xl">{title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{text}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm text-cyan-200">Conheça o serviço <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
        <div className="mt-14">
          <h2 className="font-display text-2xl">Cases publicados</h2>
          <div className="mt-5 flex flex-wrap gap-3">{caseLinks.map(([href, label]) => <Link key={href} to={href} className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-slate-200 hover:border-lime-300/50 hover:text-lime-200">{label}</Link>)}</div>
        </div>
      </div>
    </section>
  );
}
