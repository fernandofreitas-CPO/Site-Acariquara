import { motion } from 'motion/react';
import FloatingWindow from './FloatingWindow';
import { Car, GraduationCap, Scissors, ShoppingCart } from 'lucide-react';

const verticals = [
  {
    id: 'mobility',
    icon: Car,
    title: 'Mobilidade',
    color: 'text-accent',
    borderColor: 'border-accent/20',
    projects: [
      { name: 'Sinal Park', desc: 'Controle inteligente de fluxo de estacionamento com monitoramento em tempo real.' },
      { name: 'Prata', desc: 'Sistema de gestão de transporte e logística urbana.' },
    ],
  },
  {
    id: 'education',
    icon: GraduationCap,
    title: 'Educação',
    color: 'text-primary',
    borderColor: 'border-primary/20',
    projects: [
      { name: 'Plataforma Militar', desc: 'Sistema educacional escalável para formação e treinamento militar.' },
    ],
  },
  {
    id: 'lifestyle',
    icon: Scissors,
    title: 'Lifestyle',
    color: 'text-foreground',
    borderColor: 'border-foreground/20',
    projects: [
      { name: 'Barbeiro', desc: 'Gestão completa de agenda e clientes para barbearias.' },
      { name: 'Esteticista', desc: 'Plataforma de agendamento para profissionais de estética.' },
      { name: 'Salão', desc: 'Sistema integrado para salões de beleza.' },
    ],
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    title: 'E-commerce',
    color: 'text-primary',
    borderColor: 'border-primary/20',
    projects: [
      { name: 'Aurora', desc: 'Plataforma de e-commerce com foco em conversão.' },
      { name: 'Crochedadidi.com.br', desc: 'Loja virtual especializada em peças de crochê artesanal.' },
    ],
  },
];

export default function EcosystemSection() {
  return (
    <section id="ecosystem" className="relative z-20 py-24 sm:py-32 px-4 sm:px-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#111827]/20 via-[#1A1F2E]/78 to-[#1A1F2E]" />
      <div className="relative max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 sm:mb-20"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3 block">
            // ECOSSISTEMA SAS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4">
            Verticais de <span className="text-primary">Impacto</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl text-base leading-relaxed">
            Cada vertical é um sistema autônomo construído para dominar seu mercado.
          </p>
        </motion.div>

        {/* Verticals grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {verticals.map((v, idx) => (
            <FloatingWindow
              key={v.id}
              title={`vertical/${v.id}`}
              delay={idx * 0.1}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-secondary flex items-center justify-center border ${v.borderColor}`}>
                    <v.icon className={`w-5 h-5 ${v.color}`} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground">{v.title}</h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {v.projects.length} {v.projects.length === 1 ? 'projeto' : 'projetos'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {v.projects.map((p) => (
                    <div
                      key={p.name}
                      className="p-3 rounded-lg bg-background/50 border border-border/40 hover:border-primary/30 transition-colors group cursor-default"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-mono text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {p.name}
                          </h4>
                          <p className="font-body text-xs text-muted-foreground mt-1 leading-relaxed">
                            {p.desc}
                          </p>
                        </div>
                        <span className="font-mono text-[10px] text-green-500/80 mt-0.5 shrink-0">● LIVE</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FloatingWindow>
          ))}
        </div>
      </div>
    </section>
  );
}
