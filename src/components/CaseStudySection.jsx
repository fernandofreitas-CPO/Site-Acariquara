import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import FloatingWindow from './FloatingWindow';
import SinalParkShowcase from './SinalParkShowcase';
import { Database, Globe, Server, Shield, Zap, Layers, ExternalLink, Play } from 'lucide-react';

const cases = [
  {
    id: 'sinal-park',
    name: 'Estacionamento Prata',
    category: 'Mobilidade',
    desc: 'Sistema de gestão de estacionamento com operação em tempo real, controle financeiro completo, auditoria de operadores, mensalistas, convênios e emissão de nota fiscal.',
    stack: ['React', 'Tauri', 'Rust'],
    db: 'PostgreSQL',
    status: 'Production',
    deployed: 'AWS Edge',
    metrics: {
      modulos: '6',
      perfis_de_acesso: '3',
      integracoes: 'Fiscal',
    },
    hasShowcase: true,
    previewImg: '/estacionamento.jpeg',
    modules: ['Painel Operador', 'Mensalistas', 'Faturamento', 'Dashboard', 'Auditoria', 'Convênios'],
    screens: [
      {
        id: 'estacionamento1',
        title: 'Entrada de Placa',
        desc: 'Painel de operação principal com campo de placa e atalhos para funções como convênio, mensalistas e fechamento de caixa.',
        tags: ['Operação', 'Entrada'],
        img: '/estacionamento1.jpeg',
      },
      {
        id: 'estacionamento2',
        title: 'Imprimir Relatório de Pátio',
        desc: 'Escolha entre impressora térmica 80mm ou folha A4 em PDF para imprimir o status atual do pátio.',
        tags: ['Relatório', 'Pátio'],
        img: '/estacionamento2.jpeg',
      },
      {
        id: 'estacionamento3',
        title: 'Painel do Estacionamento',
        desc: 'Visão geral do sistema com navegação, resumo dos veículos no pátio e opções rápidas de saída.',
        tags: ['Dashboard', 'Resumo'],
        img: '/estacionamento3.jpeg',
      },
      {
        id: 'estacionamento4',
        title: 'Movimento Diário',
        desc: 'Relatório de fluxo de entradas e saídas com totais por período e filtros por data.',
        tags: ['Movimento', 'Relatório'],
        img: '/estacionamento4.jpeg',
      },
      {
        id: 'estacionamento5',
        title: 'Convênios e Empresas',
        desc: 'Gestão de empresas conveniadas, vagas contratadas e veículos vinculados.',
        tags: ['Convênios', 'Empresas'],
        img: '/estacionamento5.jpeg',
      },
      {
        id: 'estacionamento6',
        title: 'Controle de Acesso',
        desc: 'Defina quais painéis e ações cada operador pode acessar dentro do sistema.',
        tags: ['Permissões', 'Segurança'],
        img: '/estacionamento6.jpeg',
      },
      {
        id: 'estacionamento7',
        title: 'Histórico de Notas Fiscais',
        desc: 'Consulta de notas fiscais emitidas, com filtros e status para a gestão fiscal.',
        tags: ['Fiscal', 'Histórico'],
        img: '/estacionamento7.jpeg',
      },
      {
        id: 'estacionamento8',
        title: 'Fechamento de Caixa',
        desc: 'Resumo de turno com valores em dinheiro, cartões, PIX e totais consolidados.',
        tags: ['Caixa', 'Financeiro'],
        img: '/estacionamento8.jpeg',
      },
      {
        id: 'estacionamento9',
        title: 'Dashboard Financeiro',
        desc: 'Visão de faturamento e desempenho financeiro com indicadores e gráficos.',
        tags: ['Financeiro', 'Analytics'],
        img: '/estacionamento9.jpeg',
      },
      {
        id: 'estacionamento10',
        title: 'Auditoria',
        desc: 'Registro completo de ações do sistema, operador, data e tipo de evento.',
        tags: ['Auditoria', 'Logs'],
        img: '/estacionamento10.jpeg',
      },
      {
        id: 'estacionamento11',
        title: 'Emissor Fiscal',
        desc: 'Dados cadastrais e fiscais do emissor configurados para emissão de notas.',
        tags: ['Fiscal', 'Configuração'],
        img: '/estacionamento11.jpeg',
      },
    ],
  },
  {
    id: 'plataforma-militar',
    name: 'Qi Militar',
    category: 'Educação',
    desc: 'Plataforma educacional escalável para formação militar com módulos adaptativos, avaliações em tempo real e dashboards de performance.',
    stack: ['React', 'FastAPI', 'SQLAlchemy', 'JWT'],
    db: 'PostgreSQL',
    status: 'Production',
    deployed: 'Infraestrutura web',
    metrics: [
      'Alunos cadastrados',
      'Professores cadastrados',
      'Inscrições em cursos',
      'Conteúdos publicados',
      'Tentativas de quiz',
      'Taxa média de acertos',
    ],
    hasShowcase: true,
    previewImg: '/Captura%20de%20tela%20de%202026-05-14%2020-26-45.png',
    modules: ['Treinamentos', 'Avaliações', 'Simulador', 'Certificações', 'Relatórios'],
    screens: [
      {
        id: 'dashboard',
        title: 'Dashboard de Operações',
        desc: 'Visão unificada de operações, missões e desempenho em um painel tático.',
        tags: ['Dashboard', 'Operações'],
        img: '/Captura%20de%20tela%20de%202026-05-14%2020-26-01.png',
      },
      {
        id: 'plano',
        title: 'Plano de Missões',
        desc: 'Configuração de planos de estudo e objetivos estratégicos da operação.',
        tags: ['Planejamento', 'Missões'],
        img: '/Captura%20de%20tela%20de%202026-05-14%2020-26-33.png',
      },
      {
        id: 'disciplinas',
        title: 'Arsenal de Disciplinas',
        desc: 'Acesso rápido aos módulos táticos e progresso por disciplina.',
        tags: ['Disciplinas', 'Progresso'],
        img: '/Captura%20de%20tela%20de%202026-05-14%2020-26-59.png',
      },
      {
        id: 'comunidade',
        title: 'Fórum de Discussão',
        desc: 'Canal de comunicações táticas para troca de informações entre a unidade.',
        tags: ['Comunidade', 'Fórum'],
        img: '/Captura%20de%20tela%20de%202026-05-14%2020-27-14.png',
      },
      {
        id: 'fisica',
        title: 'Conteúdo de Física',
        desc: 'Bloco de conteúdo tático por disciplina com materiais e provas.',
        tags: ['Conteúdo', 'Física'],
        img: '/Captura%20de%20tela%20de%202026-05-14%2020-27-27.png',
      },
      {
        id: 'banco',
        title: 'Banco de Questões',
        desc: 'Geração de simulados e questões com filtro de assunto e dificuldade.',
        tags: ['Questões', 'Simulados'],
        img: '/Captura%20de%20tela%20de%202026-05-14%2020-28-14.png',
      },
      {
        id: 'missao',
        title: 'Missão Prioritária',
        desc: 'Resumo da missão atual com status de conclusão e próximos passos.',
        tags: ['Missão', 'Status'],
        img: '/Captura%20de%20tela%20de%202026-05-14%2020-28-40.png',
      },
    ],
  },
  {
    id: 'aurora',
    name: 'Aurora E-commerce',
    category: 'E-commerce',
    desc: 'Plataforma de comércio eletrônico otimizada para conversão com analytics avançados, checkout inteligente e gestão de inventário. Inclui tour em vídeo integrado para demonstrar o fluxo de vendas.',
    stack: ['React', 'Next.js', 'Stripe'],
    db: 'PostgreSQL',
    status: 'Portfólio',
    deployed: 'Infraestrutura web',
    metrics: ['Catálogo', 'Checkout', 'Gestão de estoque', 'Analytics'],
    hasShowcase: true,
    previewImg: '/Captura de tela de 2026-05-14 20-26-01.png',
    previewVideo: '/aurora.mp4',
    modules: ['Catálogo', 'Carrinho', 'Checkout', 'Gestão de Estoque', 'Analytics'],
    screens: [
      {
        id: 'aurora-video',
        title: 'Tour em Vídeo',
        desc: 'Demonstração fluida do fluxo de e-commerce Aurora, com navegação de produto e checkout.',
        tags: ['Vídeo', 'Tour'],
        img: '/Captura de tela de 2026-05-14 20-26-01.png',
        video: '/aurora.mp4',
      },
      {
        id: 'landing',
        title: 'Landing Otimizada',
        desc: 'Página inicial com recomendações dinâmicas, promoções e navegação fluida para conversão.',
        tags: ['Vendas', 'UX'],
        img: 'https://placehold.co/900x520/111827/ffffff?text=Aurora+1',
      },
      {
        id: 'produto',
        title: 'Página de Produto',
        desc: 'Detalhes ricos de produtos com recomendações, avaliações e upsell integrado.',
        tags: ['Produto', 'Conversão'],
        img: 'https://placehold.co/900x520/111827/ffffff?text=Aurora+2',
      },
      {
        id: 'checkout',
        title: 'Checkout Inteligente',
        desc: 'Fluxo de pagamento simplificado com cálculo de frete, cupons e múltiplas formas de pagamento.',
        tags: ['Checkout', 'Stripe'],
        img: 'https://placehold.co/900x520/111827/ffffff?text=Aurora+3',
      },
      {
        id: 'analytics',
        title: 'Analytics de Vendas',
        desc: 'Visão de receita, carrinho abandonado e desempenho de campanhas em tempo real.',
        tags: ['Analytics', 'Insights'],
        img: 'https://placehold.co/900x520/111827/ffffff?text=Aurora+4',
      },
    ],
  },
];

function TechSidebar({ caseData }) {
  return (
    <div className="space-y-4 font-mono text-xs">
      <div>
        <span className="text-muted-foreground uppercase tracking-widest">Stack</span>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {caseData.stack.map((s) => (
            <span key={s} className="px-2 py-1 bg-primary/10 text-primary border border-primary/20 rounded">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between border-b border-border/30 pb-1.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Database className="w-3 h-3" /> DB_ENGINE
          </span>
          <span className="text-primary">{caseData.db}</span>
        </div>
        <div className="flex justify-between border-b border-border/30 pb-1.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Shield className="w-3 h-3" /> STATUS
          </span>
          <span className="text-green-500">{caseData.status}</span>
        </div>
        <div className="flex justify-between border-b border-border/30 pb-1.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Globe className="w-3 h-3" /> DEPLOYED
          </span>
          <span className="text-foreground">{caseData.deployed}</span>
        </div>
      </div>
      <div className="pt-2 space-y-2">
        <span className="text-muted-foreground uppercase tracking-widest">Métricas</span>
        {Array.isArray(caseData.metrics) ? (
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
            {caseData.metrics.map((metric) => (
              <div key={metric} className="flex items-center gap-2 rounded border border-border/30 bg-background/50 px-2 py-1.5">
                <div className="h-1 w-1 flex-shrink-0 rounded-full bg-primary/70" />
                <span className="text-[10px] uppercase leading-snug text-muted-foreground">{metric}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2 mt-2">
            {Object.entries(caseData.metrics).map(([key, val]) => (
              <div key={key} className="text-center p-2 bg-background/50 rounded border border-border/30">
                <div className="text-primary font-bold text-sm">{val}</div>
                <div className="text-muted-foreground text-[10px] uppercase">{key}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      {caseData.modules.length > 0 && (
        <div className="pt-2">
          <span className="text-muted-foreground uppercase tracking-widest">Módulos</span>
          <div className="mt-2 space-y-1">
            {caseData.modules.map(m => (
              <div key={m} className="flex items-center gap-2 text-[10px] text-muted-foreground">
                <div className="w-1 h-1 rounded-full bg-primary/60" />
                {m}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CaseStudySection() {
  const [active, setActive] = useState(cases[0].id);
  const [showcaseOpen, setShowcaseOpen] = useState(false);
  const activeCase = cases.find((c) => c.id === active);

  return (
    <>
      <section id="cases" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3 block">
              // CASE STUDIES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4">
              Projetos em <span className="text-primary">Produção</span>
            </h2>
            <p className="font-body text-muted-foreground max-w-xl text-base leading-relaxed">
              Sistemas reais com escopo, funcionalidades e decisões técnicas documentadas.
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {cases.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`px-4 py-2 rounded font-mono text-xs uppercase tracking-widest transition-all border ${
                  active === c.id
                    ? 'bg-primary/10 text-primary border-primary/40'
                    : 'text-muted-foreground border-border/40 hover:border-primary/20 hover:text-foreground'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main panel */}
                <div className="lg:col-span-2">
                  <FloatingWindow title={`case/${activeCase.id}`} floating={false}>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest bg-primary/10 text-primary px-2 py-0.5 rounded border border-primary/20">
                          {activeCase.category}
                        </span>
                        <span className="font-mono text-[10px] text-green-500">● PRODUCTION</span>
                      </div>
                      <h3 className="font-display text-2xl text-foreground">{activeCase.name}</h3>
                      <p className="font-body text-muted-foreground leading-relaxed">
                        {activeCase.desc}
                      </p>

                      {/* Real screenshot preview for Sinal Park */}
                      {(activeCase.previewVideo || activeCase.previewImg) && (
                        <div className="mt-4 relative rounded-lg overflow-hidden border border-border/40 group cursor-pointer"
                          onClick={() => setShowcaseOpen(true)}>
                          {activeCase.previewVideo ? (
                            <video
                              src={activeCase.previewVideo}
                              poster={activeCase.previewImg}
                              preload="metadata"
                              autoPlay
                              muted
                              loop
                              playsInline
                              className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                            />
                          ) : (
                            <img
                              src={activeCase.previewImg}
                              alt={activeCase.name}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-auto opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                            />
                          )}
                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="font-mono text-xs text-white/80">{activeCase.name} · {activeCase.status}</span>
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/90 rounded text-primary-foreground font-mono text-xs">
                              <Play className="w-3 h-3" /> Assistir Vídeo
                            </div>
                          </div>
                          {/* Always visible label */}
                          <div className="absolute top-3 right-3">
                            <span className="px-2 py-1 bg-black/60 rounded font-mono text-[10px] text-green-400 border border-green-500/30">
                              VER PROJETO
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Fallback metrics panel for non-showcase */}
                      {!activeCase.previewImg && (
                        <div className="mt-6 p-4 rounded-lg bg-background/70 border border-border/40">
                          <div className="flex items-center gap-2 mb-4">
                            <Layers className="w-4 h-4 text-primary" />
                            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                              Dashboard Preview
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            {[
                              { label: 'Requests/s', value: '1.2K', icon: Zap },
                              { label: 'Uptime', value: activeCase.metrics.uptime, icon: Server },
                              { label: 'Latency', value: activeCase.metrics.latency, icon: Globe },
                            ].map((m) => (
                              <div key={m.label} className="p-3 rounded bg-secondary/50 border border-border/30 text-center">
                                <m.icon className="w-4 h-4 text-primary mx-auto mb-1.5" />
                                <div className="font-mono text-lg text-foreground font-bold">{m.value}</div>
                                <div className="font-mono text-[10px] text-muted-foreground uppercase">{m.label}</div>
                              </div>
                            ))}
                          </div>
                          <div className="mt-4 space-y-1.5">
                            {[75, 90, 60, 85, 45, 95, 70].map((w, i) => (
                              <motion.div key={i} className="h-1 rounded-full bg-primary/20 overflow-hidden">
                                <motion.div
                                  className="h-full rounded-full bg-primary/60"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${w}%` }}
                                  transition={{ delay: 0.3 + i * 0.08, duration: 0.8, ease: 'easeOut' }}
                                />
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* CTA button for showcase */}
                      {activeCase.hasShowcase && (
                        <motion.button
                          onClick={() => setShowcaseOpen(true)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full mt-2 py-3 rounded-lg border border-primary/40 bg-primary/5 hover:bg-primary/10 text-primary font-mono text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2 group"
                        >
                          <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          Ver Sistema Completo — {activeCase.modules.length} Módulos
                        </motion.button>
                      )}
                    </div>
                  </FloatingWindow>
                </div>

                {/* Sidebar */}
                <div>
                  <FloatingWindow title="system.manifest" floating={false} delay={0.1}>
                    <TechSidebar caseData={activeCase} />
                  </FloatingWindow>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Showcase Modal */}
      <SinalParkShowcase isOpen={showcaseOpen} onClose={() => setShowcaseOpen(false)} caseData={activeCase} />
    </>
  );
}
