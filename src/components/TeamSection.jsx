import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import FloatingWindow from './FloatingWindow';
import { Code2, GitBranch, Shield, X } from 'lucide-react';

const architects = [
  {
    name: 'Breno Santos',
    role: 'Lead Architect',
    focus: 'System Design & Frontend',
    icon: Shield,
    index: '00',
    since: '2021',
    bio: [
      'Breno atua na arquitetura de software e na definição técnica das interfaces desenvolvidas pela Acariquara Tech.',
      'Seu trabalho inclui organização de componentes, sistemas de design e decisões de desempenho para produtos digitais.',
      'Também participa da documentação das decisões de arquitetura e da revisão técnica dos projetos.',
    ],
    tags: ['React', 'System Design', 'TypeScript', 'Architecture'],
  },
  {
    name: 'Rafael Simões',
    role: 'Senior Engineer',
    focus: 'Backend & Mobile',
    icon: GitBranch,
    photo: '/team/rafael-simoes.jpeg',
    photoClassName: 'architect-photo architect-photo-rafael',
    index: '01',
    since: '2022',
    bio: [
      'Rafael atua no desenvolvimento de APIs, serviços de backend e integrações usadas nos produtos da Acariquara Tech.',
      'Também participa de projetos mobile e da conexão entre aplicativos, serviços e bancos de dados.',
      'Seu foco é manter contratos de integração claros e fluxos de dados consistentes.',
    ],
    tags: ['Node.js', 'Kotlin', 'Swift', 'PostgreSQL'],
  },
  {
    name: 'Fernando Freitas',
    role: 'Full-Stack Developer',
    focus: 'Security & Infrastructure',
    icon: Code2,
    photo: '/team/fernando-freitas.jpeg',
    photoClassName: 'architect-photo architect-photo-fernando',
    index: '02',
    since: '2022',
    bio: [
      'Fernando atua entre desenvolvimento full-stack e infraestrutura nos projetos da Acariquara Tech.',
      'Seu trabalho envolve implantação, revisão de configurações e práticas de segurança adequadas ao escopo de cada sistema.',
      'Também contribui em tarefas que exigem coordenação entre frontend, backend e ambiente de execução.',
    ],
    tags: ['Security', 'DevOps', 'Docker', 'Terraform'],
  },
  {
    name: 'Thiago Simões',
    role: 'Software Engineer',
    focus: 'HR Director & DevOps',
    icon: Code2,
    photo: '/team/thiago-simoes.jpeg',
    photoClassName: 'architect-photo',
    index: '03',
    since: '2023',
    bio: [
      'Thiago atua em engenharia de software, operações e organização interna da equipe.',
      'Em DevOps, participa da configuração de monitoramento, alertas e fluxos de implantação dos projetos.',
      'Seu trabalho conecta rotinas de equipe e práticas de entrega de software.',
    ],
    tags: ['DevOps', 'People Ops', 'Kubernetes', 'Monitoring'],
  },
];

function BioModal({ person, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6"
      style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(10px)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-lg rounded-xl overflow-hidden border border-border bg-background"
        style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.5)' }}
      >
        {/* title bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-muted/30">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-primary/60" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/50 ml-1">
              architect.{person.index}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* header */}
        <div className="flex items-center gap-4 px-6 pt-5 pb-4 border-b border-border/50">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 overflow-hidden">
            {person.photo ? (
              <img
                src={person.photo}
                alt={`Foto de ${person.name}`}
                loading="lazy"
                decoding="async"
                className={person.photoClassName ?? 'architect-photo'}
              />
            ) : (
              <person.icon className="w-5 h-5 text-primary" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg text-foreground leading-tight">{person.name}</h3>
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary mt-0.5">
              {person.role} — {person.focus}
            </p>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/40 border border-border rounded px-2 py-1 shrink-0">
            since {person.since}
          </span>
        </div>

        {/* bio paragraphs */}
        <div className="px-6 py-5 space-y-3">
          {person.bio.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.3 }}
              className="font-body text-sm text-muted-foreground leading-relaxed"
            >
              {para}
            </motion.p>
          ))}

          {/* stack tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap gap-2 pt-2"
          >
            {person.tags.map(tag => (
              <span
                key={tag}
                className="font-mono text-[9px] uppercase tracking-widest text-primary border border-primary/20 rounded px-2.5 py-1 bg-primary/5"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* footer */}
        <div className="px-6 py-3 border-t border-border/50 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="font-mono text-[9px] text-muted-foreground/40 tracking-widest uppercase">
            // status: active · acariquaratech.com
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function TeamSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="team" className="relative z-10 py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3 block">
            // ARQUITETOS DO SISTEMA
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4">
            Os <span className="text-primary">Engenheiros</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl text-base leading-relaxed">
            Cada sistema carrega a assinatura de quem o projetou.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {architects.map((a, i) => (
            <FloatingWindow key={a.name} title={`architect.${i}`} delay={i * 0.1}>
              <div
                className="text-center space-y-3 cursor-pointer"
                onClick={() => setSelected(a)}
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto overflow-hidden">
                  {a.photo ? (
                    <img
                      src={a.photo}
                      alt={`Foto de ${a.name}`}
                      loading="lazy"
                      decoding="async"
                      className={a.photoClassName ?? 'architect-photo'}
                    />
                  ) : (
                    <a.icon className="w-7 h-7 text-primary" />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-base text-foreground">{a.name}</h3>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-primary mt-1">
                    {a.role}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-2">
                    {a.focus}
                  </p>
                </div>
                <div className="pt-2">
                  <span className="font-mono text-[10px] text-muted-foreground/60 cursor-pointer hover:text-primary transition-colors">
                    [ View Signature ]
                  </span>
                </div>
              </div>
            </FloatingWindow>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <BioModal person={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
