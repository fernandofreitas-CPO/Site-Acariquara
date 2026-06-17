import { Terminal } from 'lucide-react';

export default function Footer({ onTerminalOpen }) {
  return (
    <footer className="relative z-10 border-t border-border/30 py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-2.5">
              <img
                src="/image.png"
                alt="AcariquaraTech Logo"
                className="w-8 h-8 rounded-lg object-cover"
              />
              <span className="font-display text-sm text-foreground">
                AcariquaraTech
              </span>
            </div>
            <p className="font-mono text-xs text-muted-foreground mt-1">
              Engenharia digital firme, fluida e sem travamentos.
            </p>
            <p className="font-mono text-[10px] text-muted-foreground/60 mt-2">
              © 2026 AcariquaraTech. Todos os direitos reservados.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="mailto:contato@acariquaratech.com" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">
              contato@acariquaratech.com
            </a>
            <button
              onClick={onTerminalOpen}
              className="w-9 h-9 rounded-lg border border-border/40 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
              title="Abrir Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}