import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Menu, X, Terminal } from 'lucide-react';
import { easeOutExpo, reduceMotionVariant } from '@/lib/motion';

const navLinks = [
  { label: 'Nexus', href: '#hero' },
  { label: 'Ecossistema', href: '#ecosystem' },
  { label: 'Cases', href: '#cases' },
  { label: 'Arquitetos', href: '#team' },
];

export default function Navbar({ onTerminalOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={reduceMotionVariant(shouldReduceMotion, { y: -80 })}
        animate={{ y: 0 }}
        transition={{ duration: 0.58, ease: easeOutExpo }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-strong shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button onClick={() => scrollTo('#hero')} className="flex items-center gap-2.5 group">
              <img
                src="/image.png"
                alt="AcariquaraTech Logo"
                className="w-9 h-9 rounded-lg object-cover"
              />
              <span className="font-display text-sm tracking-tight text-foreground hidden sm:block">
                AcariquaraTech
              </span>
            </button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-slate-100/82 hover:text-cyan-200 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={onTerminalOpen}
                className="ml-3 px-4 py-2 border border-cyan-200/55 bg-[#08111f]/72 text-cyan-100 font-mono text-xs font-semibold uppercase tracking-widest shadow-[0_10px_28px_-22px_rgba(0,229,255,0.8)] hover:border-lime-200/70 hover:bg-primary/15 hover:text-white transition-all rounded"
              >
                <span className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" />
                  Diagnóstico
                </span>
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden text-foreground p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.24, ease: easeOutExpo }}
            className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-xl pt-20 px-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="py-3 font-mono text-lg font-semibold uppercase tracking-widest text-slate-100/85 hover:text-cyan-200 transition-colors text-left border-b border-border/30"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => { setMobileOpen(false); onTerminalOpen(); }}
                className="mt-4 py-3 px-6 border border-cyan-200/55 bg-[#08111f]/82 text-cyan-100 font-mono text-sm font-semibold uppercase tracking-widest hover:border-lime-200/70 hover:bg-primary/15 hover:text-white transition-all rounded text-center"
              >
                Iniciar Diagnóstico Técnico
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
