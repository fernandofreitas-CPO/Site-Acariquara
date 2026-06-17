import { motion } from 'framer-motion';
import LiveCounter from './LiveCounter';
import DigitalTree from './DigitalTree';

export default function HeroSection({ onTerminalOpen }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── Digital Tree Canvas (fills the right half / full bg) ── */}
      <div className="absolute inset-0 z-0">
        <DigitalTree logoUrl="/image.png" />
      </div>

      {/* Very subtle left fade so text stays readable without hiding the background */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#0f172a]/30 via-[#0f172a]/12 to-transparent" />
      {/* Very light bottom fade */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-t from-[#0f172a]/25 via-transparent to-transparent" />
      <div className="absolute inset-x-0 top-0 h-48 z-[1] pointer-events-none bg-[radial-gradient(circle_at_top,rgba(0,229,255,0.08),transparent_45%)]" />
      <div className="absolute inset-y-0 right-0 w-72 z-[1] pointer-events-none bg-[radial-gradient(circle_at_center,rgba(127,255,0,0.04),transparent_40%)]" />

      {/* ── Text Content (left aligned) ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 pt-28 pb-20">
        <div className="relative max-w-2xl lg:max-w-[44rem]">
          <div className="pointer-events-none absolute -left-10 top-16 h-64 w-64 rounded-full bg-cyan-400/6 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-44 h-48 w-48 rounded-full bg-lime-400/5 blur-3xl" />
          <div className="pointer-events-none absolute left-0 top-72 h-44 w-44 rounded-full bg-cyan-300/8 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-cyan-300/15 to-transparent" />

          {/* Tag */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-5"
          >
            // AcariquaraTech — Arquitetura Digital Inteligente
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 90, damping: 18 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.92] tracking-tight mb-6"
          >
            <span className="text-foreground">AcariquaraTech cria</span>
            <br />
            <span className="text-gradient-hero text-breathe">plataformas de alta performance</span>
            <br />
            <span className="text-foreground">que conectam pessoas e resultados.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="text-muted-foreground max-w-xl text-sm md:text-base leading-7 tracking-wide mb-8"
          >
            Integramos design, dados e automação para entregar experiências digitais elegantes, rápidas e sem travamento.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10"
          >
            <div className="glass-soft bg-[#08101B]/12 border border-white/10 p-5 shadow-[0_12px_30px_-20px_rgba(0,229,255,0.2)]">
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Performance</p>
              <p className="text-2xl font-semibold text-foreground">+120%</p>
              <p className="text-xs text-muted-foreground mt-2">Carga e velocidade sem lag.</p>
            </div>
            <div className="glass-soft bg-[#08101B]/12 border border-white/10 p-5 shadow-[0_12px_30px_-20px_rgba(127,255,0,0.16)]">
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Escalabilidade</p>
              <p className="text-2xl font-semibold text-foreground">zero limite</p>
              <p className="text-xs text-muted-foreground mt-2">Infra pronta para crescer com você.</p>
            </div>
            <div className="glass-soft bg-[#08101B]/12 border border-white/10 p-5 shadow-[0_12px_30px_-20px_rgba(0,180,216,0.16)]">
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Suporte</p>
              <p className="text-2xl font-semibold text-foreground">24/7</p>
              <p className="text-xs text-muted-foreground mt-2">Operação contínua e atendimento ativo.</p>
            </div>
          </motion.div>

          {/* Live Counters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="mb-8"
          >
            <LiveCounter />
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.95, type: 'spring', stiffness: 100, damping: 20 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <button
              onClick={onTerminalOpen}
              className="group relative overflow-hidden rounded-full border border-cyan-300/20 bg-[#0D1A2C]/95 px-8 py-3.5 font-mono text-sm uppercase tracking-[0.35em] text-primary-foreground shadow-[0_15px_45px_-30px_rgba(0,229,255,0.3)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(0,229,255,0.35)]"
            >
              <span className="relative z-10">Diagnóstico Técnico</span>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-300/20 via-transparent to-lime-300/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </button>
            <button
              onClick={() => document.querySelector('#ecosystem')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative rounded-full border border-border px-8 py-3.5 text-muted-foreground font-mono text-sm uppercase tracking-[0.35em] transition-all hover:border-primary/40 hover:text-foreground"
            >
              <span className="relative z-10">Explorar o Ecossistema</span>
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-5 h-8 border border-muted-foreground/30 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}