import { useMemo, useState, useEffect, useRef } from 'react';
import { Mail, Phone, ChevronDown, ChevronUp, Zap, Shield, Clock } from 'lucide-react';

const FAQS = [
  {
    q: 'Como solicito um orçamento?',
    a: 'Envie seu briefing pelo WhatsApp ou email e nossa equipe prepara uma proposta personalizada em até 24 horas úteis.',
  },
  {
    q: 'Vocês integram com sistemas existentes?',
    a: 'Sim. Desenvolvemos integrações com ERPs, CRMs e plataformas de pagamento com foco absoluto em estabilidade e performance.',
  },
  {
    q: 'Qual o prazo para iniciar um projeto?',
    a: 'Primeiro contato em 1 dia útil. Planejamento iniciado em até 3 dias após aprovação do briefing.',
  },
];

export default function ContactSection() {
  const [openFaq, setOpenFaq] = useState(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const sectionRef = useRef(null);

  const whatsappLink = useMemo(
    () => 'https://wa.me/5592984292032?text=Ol%C3%A1%20AcariquaraTech%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.',
    []
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      setGlowPos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    section.addEventListener('mousemove', onMove);
    return () => section.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .at-section { font-family: 'DM Sans', sans-serif; }
        .at-display { font-family: 'Syne', sans-serif; }

        .at-scan-line {
          position: absolute; inset: 0;
          background: repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(0,229,255,0.012) 2px, rgba(0,229,255,0.012) 4px
          );
          pointer-events: none; z-index: 1;
        }
        .at-noise {
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none; z-index: 1;
        }
        .at-border-glow {
          box-shadow: 0 0 0 1px rgba(0,229,255,0.12), 0 20px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05);
        }
        .at-btn-whatsapp {
          background: linear-gradient(135deg, #00c853, #00e676);
          box-shadow: 0 0 30px rgba(0,200,83,0.3), 0 4px 20px rgba(0,0,0,0.3);
          transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }
        .at-btn-whatsapp:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 0 50px rgba(0,200,83,0.5), 0 8px 30px rgba(0,0,0,0.4);
        }
        .at-btn-email {
          background: linear-gradient(135deg, #1a2744, #243558);
          box-shadow: 0 0 30px rgba(0,100,200,0.2), 0 4px 20px rgba(0,0,0,0.3);
          transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }
        .at-btn-email:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 0 50px rgba(0,100,255,0.3), 0 8px 30px rgba(0,0,0,0.4);
        }
        @keyframes at-pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.7); }
        }
        @keyframes at-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .at-shimmer-text {
          background: linear-gradient(90deg, #e2e8f0 0%, #00e5ff 40%, #e2e8f0 80%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: at-shimmer 4s linear infinite;
        }
        .at-stat-card { transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1); }
        .at-stat-card:hover { transform: translateY(-4px); }
        .at-faq-item { transition: all 0.3s ease; }
        .at-faq-item:hover { border-color: rgba(0,229,255,0.2) !important; }
        .at-tag {
          background: linear-gradient(135deg, rgba(0,229,255,0.08), rgba(0,180,255,0.04));
          border: 1px solid rgba(0,229,255,0.2);
          backdrop-filter: blur(8px);
        }
        .at-online-dot {
          width: 8px; height: 8px;
          background: #00e676; border-radius: 50%;
          box-shadow: 0 0 8px #00e676;
          animation: at-pulse-dot 2s ease-in-out infinite;
        }
        .at-header-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0,229,255,0.4), transparent);
        }
        .at-cta-strip {
          background: linear-gradient(135deg, rgba(0,229,255,0.05), rgba(0,100,180,0.03));
          border: 1px solid rgba(0,229,255,0.1);
          transition: all 0.3s ease;
        }
        .at-cta-strip:hover {
          border-color: rgba(0,229,255,0.22);
          box-shadow: 0 0 50px rgba(0,229,255,0.06);
        }
      `}</style>

      <section
        ref={sectionRef}
        id="contact"
        className="at-section relative overflow-hidden py-28 px-4 sm:px-6"
        style={{ background: 'linear-gradient(170deg, #060d1a 0%, #080f1e 40%, #050c18 100%)' }}
      >
        <div className="at-noise" />
        <div className="at-scan-line" />

        {/* Orbs */}
        <div style={{
          position: 'absolute', top: '10%', left: '-10%', width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(0,100,180,0.08) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '5%', right: '-5%', width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(0,229,255,0.05) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />

        {/* Cursor glow */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(800px circle at ${glowPos.x}% ${glowPos.y}%, rgba(0,229,255,0.03), transparent 50%)`,
        }} />

        <div className="relative z-10 max-w-7xl mx-auto">

          {/* Header */}
          <div className="mb-20 text-center">
            <div className="inline-flex items-center gap-2 at-tag rounded-full px-4 py-1.5 mb-6">
              <div className="at-online-dot" />
              <span className="at-display text-xs tracking-widest text-cyan-300 uppercase">Suporte Online</span>
            </div>
            <h2 className="at-display at-shimmer-text text-5xl sm:text-6xl lg:text-7xl font-800 leading-none mb-6">
              Vamos construir<br />algo extraordinário.
            </h2>
            <p className="at-section text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
              Da Amazônia para o mundo — tecnologia de ponta ao alcance da sua empresa.
            </p>
            <div className="at-header-line mt-10 max-w-xs mx-auto" />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-20">
            {[
              { icon: Zap, label: 'Soluções em produção', value: '4' },
              { icon: Shield, label: 'Foco empresarial', value: 'B2B' },
              { icon: Clock, label: 'Suporte', value: '24h' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="at-stat-card text-center rounded-2xl p-5 at-border-glow"
                style={{ background: 'rgba(8,16,28,0.7)', backdropFilter: 'blur(20px)' }}>
                <Icon className="w-5 h-5 text-cyan-400 mx-auto mb-2 opacity-80" />
                <p className="at-display text-3xl font-700 text-white">
                  {value}
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500 mt-1 uppercase tracking-wider leading-tight">{label}</p>
              </div>
            ))}
          </div>

          {/* Main grid */}
          <div className="grid gap-8 lg:grid-cols-2 items-start max-w-5xl mx-auto">

            {/* Contact cards */}
            <div className="space-y-4">
              <a href={whatsappLink} target="_blank" rel="noreferrer"
                className="at-btn-whatsapp group relative rounded-3xl p-7 block overflow-hidden">
                <div style={{
                  position: 'absolute', top: -20, right: -20, width: 140, height: 140,
                  background: 'radial-gradient(circle, rgba(255,255,255,0.1), transparent)',
                  borderRadius: '50%',
                }} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
                      style={{ width: 52, height: 52 }}>
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <span className="at-display text-xs text-white/50 uppercase tracking-widest">WhatsApp</span>
                  </div>
                  <p className="at-display text-2xl font-700 text-white mb-1">Converse agora</p>
                  <p className="text-base text-white/75 font-medium">+55 92 98429-2032</p>
                  <div className="mt-5 flex items-center gap-2">
                    <div style={{ width: 6, height: 6, background: '#fff', borderRadius: '50%', opacity: 0.8 }} />
                    <span className="text-xs text-white/60">Atendimento imediato</span>
                  </div>
                </div>
              </a>

              <a href="mailto:suporte@acariquaratech.com"
                className="at-btn-email group relative rounded-3xl p-7 block at-border-glow overflow-hidden"
                style={{ backdropFilter: 'blur(20px)' }}>
                <div style={{
                  position: 'absolute', top: -20, right: -20, width: 140, height: 140,
                  background: 'radial-gradient(circle, rgba(0,150,255,0.12), transparent)',
                  borderRadius: '50%',
                }} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center justify-center rounded-2xl"
                      style={{ width: 52, height: 52, background: 'rgba(0,150,255,0.2)' }}>
                      <Mail className="w-6 h-6 text-cyan-300" />
                    </div>
                    <span className="at-display text-xs text-slate-400 uppercase tracking-widest">Email</span>
                  </div>
                  <p className="at-display text-2xl font-700 text-white mb-1">Envie um briefing</p>
                  <p className="text-base text-slate-400">suporte@acariquaratech.com</p>
                  <div className="mt-5 flex items-center gap-2">
                    <div style={{ width: 6, height: 6, background: '#00b4d8', borderRadius: '50%' }} />
                    <span className="text-xs text-slate-500">Resposta em até 24h</span>
                  </div>
                </div>
              </a>
            </div>

            {/* FAQ */}
            <div className="rounded-3xl at-border-glow overflow-hidden"
              style={{ background: 'rgba(8,14,26,0.8)', backdropFilter: 'blur(24px)' }}>
              <div className="p-6 border-b border-white/5">
                <p className="at-display text-xs uppercase tracking-widest text-cyan-400/70">Dúvidas frequentes</p>
                <h3 className="at-display text-xl font-700 text-white mt-1">Perguntas & Respostas</h3>
              </div>
              <div className="divide-y divide-white/5">
                {FAQS.map((faq, i) => (
                  <div key={i} className="at-faq-item border border-transparent cursor-pointer"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <div className="flex items-center justify-between gap-4 p-5">
                      <p className="text-sm font-500 text-white">{faq.q}</p>
                      <div className="flex-shrink-0 text-cyan-400 opacity-60">
                        {openFaq === i ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                    {openFaq === i && (
                      <div className="px-5 pb-5">
                        <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA strip */}
          <div className="mt-12 max-w-5xl mx-auto at-cta-strip rounded-3xl p-7 flex flex-col sm:flex-row items-center justify-between gap-6"
            style={{ backdropFilter: 'blur(20px)' }}>
            <div>
              <p className="at-display text-lg font-700 text-white mb-1">Pronto para começar?</p>
              <p className="text-sm text-slate-400">Nossa equipe responde em menos de 24 horas úteis.</p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <a href={whatsappLink} target="_blank" rel="noreferrer"
                className="at-btn-whatsapp inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-600 text-white">
                <Phone className="w-4 h-4" />
                WhatsApp
              </a>
              <a href="mailto:suporte@acariquaratech.com"
                className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-600 text-cyan-200"
                style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.2)' }}>
                <Mail className="w-4 h-4" />
                Email
              </a>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-16 text-center">
            <div className="at-header-line mb-8 max-w-sm mx-auto" />
            <p className="text-xs text-slate-600 uppercase tracking-widest">
              AcariquaraTech · Manaus, Amazonas · Da floresta para o futuro
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
