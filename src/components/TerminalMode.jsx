import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const PROJECTS = {
  mobility: ['Sinal Park', 'Prata'],
  education: ['Plataforma Militar'],
  lifestyle: ['Barbeiro', 'Esteticista', 'Salão'],
  ecommerce: ['Aurora', 'Crochedadidi.com.br'],
};

const HELP_TEXT = `
Comandos disponíveis:
  ls /projects          Lista todas as verticais
  ls /projects/<name>   Lista projetos de uma vertical
  cat /about            Sobre a AcariquaraTech
  cat /team             Nossos arquitetos
  contact --now         Informações de contato
  clear                 Limpar terminal
  help                  Este menu
  exit                  Sair do terminal
`;

const ABOUT_TEXT = `
╔══════════════════════════════════════════════╗
║  ACARIQUARATECH                              ║
║  Engenharia de Software com Raízes Profundas ║
╠══════════════════════════════════════════════╣
║  Fundada em Manaus, AM                       ║
║  Sistemas Ativos: 3                          ║
║  Linhas de Código: 1.2M+                     ║
║  Status: Operational                         ║
╚══════════════════════════════════════════════╝
`;

const TEAM_TEXT = `
┌─────────────────────────────────────┐
│ SYSTEM ARCHITECTS                   │
├─────────────────────────────────────┤
│ Breno Santos    → Lead Architect    │
│ Rafael Simões   → Senior Engineer   │
│ Fernando        → Full-Stack Dev    │
│ Thiago Simões   → Software Engineer │
└─────────────────────────────────────┘
`;

const CONTACT_TEXT = `
┌─────────────────────────────────────────┐
│ CONTACT INITIATED                       │
├─────────────────────────────────────────┤
│ Email: contato@acariquaratech.com       │
│ Status: Pronto para diagnóstico técnico │
│                                         │
│ "Construímos sistemas que resistem."    │
└─────────────────────────────────────────┘
`;

const INITIAL_LINES = [
  { type: 'system', text: 'AcariquaraTech Terminal v2.0.0' },
  { type: 'system', text: 'Digite "help" para lista de comandos.\n' },
];

export default function TerminalMode({ isOpen, onClose }) {
  const [lines, setLines] = useState(INITIAL_LINES);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const processCommand = useCallback((cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines = [{ type: 'input', text: `guest@acariquara:~$ ${cmd}` }];

    if (trimmed === 'help') {
      newLines.push({ type: 'output', text: HELP_TEXT });
    } else if (trimmed === 'ls /projects' || trimmed === 'ls projects') {
      newLines.push({ type: 'output', text: `\n  [Mobility]  [Education]  [Lifestyle]  [E-commerce]\n\n  Use: ls /projects/<nome> para detalhes.\n` });
    } else if (trimmed.startsWith('ls /projects/')) {
      const key = trimmed.split('/projects/')[1];
      const match = Object.entries(PROJECTS).find(([k]) => k.startsWith(key));
      if (match) {
        newLines.push({ type: 'output', text: `\n  ${match[0].toUpperCase()}:\n  ${match[1].map(p => `→ ${p}`).join('\n  ')}\n` });
      } else {
        newLines.push({ type: 'error', text: `  Vertical "${key}" não encontrada. Use: ls /projects` });
      }
    } else if (trimmed === 'cat /about' || trimmed === 'about') {
      newLines.push({ type: 'output', text: ABOUT_TEXT });
    } else if (trimmed === 'cat /team' || trimmed === 'team') {
      newLines.push({ type: 'output', text: TEAM_TEXT });
    } else if (trimmed === 'contact --now' || trimmed === 'contact') {
      newLines.push({ type: 'output', text: CONTACT_TEXT });
    } else if (trimmed === 'clear') {
      setLines(INITIAL_LINES);
      return;
    } else if (trimmed === 'exit' || trimmed === 'sair' || trimmed === 'quit' || trimmed === 'q' || trimmed === 'fechar' || trimmed === 'close') {
      onClose();
      return;
    } else if (trimmed === '') {
      // empty
    } else {
      newLines.push({ type: 'error', text: `  Comando não reconhecido: "${cmd}". Digite "help".` });
    }

    setLines((prev) => [...prev, ...newLines]);
  }, [onClose]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      processCommand(input);
      setInput('');
    } else if (e.key === 'Escape' || e.key === 'Esc') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] bg-[#0E1117] crt-scanline"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 text-green-500/60 hover:text-green-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Terminal content */}
          <div
            ref={scrollRef}
            className="h-full overflow-y-auto p-4 sm:p-8 pb-20 font-mono text-sm leading-relaxed"
          >
            {lines.map((line, i) => (
              <div
                key={i}
                className={`whitespace-pre-wrap ${
                  line.type === 'input'
                    ? 'text-green-400'
                    : line.type === 'error'
                    ? 'text-red-400'
                    : line.type === 'system'
                    ? 'text-primary'
                    : 'text-green-500/80'
                }`}
              >
                {line.text}
              </div>
            ))}

            {/* Input line */}
            <div className="flex items-center mt-1">
              <span className="text-green-400 mr-2">guest@acariquara:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-green-400 outline-none font-mono text-sm caret-green-400"
                spellCheck={false}
                autoComplete="off"
              />
              <span className="w-2 h-4 bg-green-400 animate-pulse ml-0.5" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
