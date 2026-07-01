import { motion, useReducedMotion } from 'motion/react';
import LiveCounter from './LiveCounter';
import DigitalTree from './DigitalTree';
import { easeOutExpo, fadeUp, reduceMotionVariant, stagger } from '@/lib/motion';

export default function HeroSection({ onTerminalOpen }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="hero" className="relative min-h-[100dvh] md:min-h-[118dvh] flex items-center md:items-start overflow-visible">

      {/* ── Digital Tree Canvas (fills the right half / full bg) ── */}
      <div className="absolute inset-x-0 top-0 h-[128dvh] z-0 pointer-events-none">
        <DigitalTree />
      </div>

      {/* Very subtle left fade so text stays readable without hiding the background */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#08111f]/78 via-[#0f172a]/34 to-[#0f172a]/8" />
      {/* Very light bottom fade */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-t from-[#07101d]/45 via-transparent to-transparent" />
      <div className="absolute inset-x-0 top-0 h-48 z-[1] pointer-events-none bg-[radial-gradient(circle_at_top,rgba(0,229,255,0.12),transparent_45%)]" />
      <div className="absolute inset-y-0 right-0 w-72 z-[1] pointer-events-none bg-[radial-gradient(circle_at_center,rgba(127,255,0,0.04),transparent_40%)]" />

      {/* ── Text Content (left aligned) ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 pt-28 pb-20">
        <div className="relative max-w-2xl lg:max-w-[44rem]">
          <div className="pointer-events-none absolute -left-10 top-16 h-64 w-64 rounded-full bg-cyan-400/8 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-44 h-48 w-48 rounded-full bg-lime-400/7 blur-3xl" />
          <div className="pointer-events-none absolute left-0 top-72 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-cyan-300/15 to-transparent" />

          {/* Tag */}
          <motion.p
            initial={reduceMotionVariant(shouldReduceMotion, { opacity: 0, y: 16 })}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.15, duration: 0.55, ease: easeOutExpo }}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-cyan-200 mb-5 drop-shadow-[0_0_18px_rgba(0,229,255,0.35)]"
          >
            // Software, IA e automação em Manaus
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={reduceMotionVariant(shouldReduceMotion, { opacity: 0, y: 34, filter: 'blur(10px)' })}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.28, duration: 0.82, ease: easeOutExpo }}
            className="font-display text-[2.65rem] sm:text-5xl md:text-6xl leading-[0.98] tracking-tight mb-6 drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)]"
          >
            <span className="text-foreground">Software sob medida</span>
            <br />
            <span className="text-gradient-hero text-breathe">IA e automação</span>
            <br />
            <span className="text-foreground">para operações mais eficientes.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotionVariant(shouldReduceMotion, { opacity: 0, y: 24 })}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.44, duration: 0.64, ease: easeOutExpo }}
            className="text-slate-100/90 max-w-2xl text-base md:text-lg leading-8 tracking-wide mb-8 drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]"
          >
            Desenvolvemos sistemas, agentes de IA, integrações e dashboards para reduzir trabalho manual, conectar dados e melhorar decisões empresariais.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={shouldReduceMotion ? undefined : stagger}
            transition={{ delay: 0.58 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10"
          >
            <motion.div variants={shouldReduceMotion ? undefined : fadeUp} className="glass-soft bg-[#08101B]/12 border border-white/10 p-5 shadow-[0_12px_30px_-20px_rgba(0,229,255,0.2)]">
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Diagnóstico</p>
              <p className="text-2xl font-semibold text-foreground">Processos</p>
              <p className="text-xs text-muted-foreground mt-2">Problemas e métricas antes da tecnologia.</p>
            </motion.div>
            <motion.div variants={shouldReduceMotion ? undefined : fadeUp} className="glass-soft bg-[#08101B]/12 border border-white/10 p-5 shadow-[0_12px_30px_-20px_rgba(127,255,0,0.16)]">
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Engenharia</p>
              <p className="text-2xl font-semibold text-foreground">Sob medida</p>
              <p className="text-xs text-muted-foreground mt-2">Arquitetura adequada à operação.</p>
            </motion.div>
            <motion.div variants={shouldReduceMotion ? undefined : fadeUp} className="glass-soft bg-[#08101B]/12 border border-white/10 p-5 shadow-[0_12px_30px_-20px_rgba(0,180,216,0.16)]">
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Evidência</p>
              <p className="text-2xl font-semibold text-foreground">Mensurável</p>
              <p className="text-xs text-muted-foreground mt-2">Resultados comparados com uma linha de base.</p>
            </motion.div>
          </motion.div>

          {/* Live Counters */}
          <motion.div
            initial={reduceMotionVariant(shouldReduceMotion, { opacity: 0, y: 16 })}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.72, duration: 0.56, ease: easeOutExpo }}
            className="mb-8"
          >
            <LiveCounter />
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={reduceMotionVariant(shouldReduceMotion, { opacity: 0, scale: 0.96 })}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.86, duration: 0.5, ease: easeOutExpo }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <button
              onClick={onTerminalOpen}
              className="hero-cta hero-cta-primary group relative overflow-hidden rounded-full px-8 py-3.5 font-mono text-sm font-semibold uppercase tracking-[0.22em] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="relative z-10">Diagnóstico Técnico</span>
              <div className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </button>
            <button
              onClick={() => document.querySelector('#ecosystem')?.scrollIntoView({ behavior: 'smooth' })}
              className="hero-cta hero-cta-secondary group relative overflow-hidden rounded-full px-8 py-3.5 font-mono text-sm font-semibold uppercase tracking-[0.22em] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="relative z-10">Explorar o Ecossistema</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-300/12 to-lime-300/12 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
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
        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-5 h-8 border border-muted-foreground/30 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
