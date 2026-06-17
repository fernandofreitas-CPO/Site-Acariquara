import { useState, useEffect, useRef } from "react";
import { Send, X, Phone, Mail } from "lucide-react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const CANNED = [
  { key: "ola",        answer: "Olá! Sou ARIA, a IA da AcariquaraTech. Como posso ajudar hoje?" },
  { key: "oi",         answer: "Oi! Sou a ARIA, assistente virtual da AcariquaraTech. Quer saber sobre nossos serviços, projetos ou suporte?" },
  { key: "orcamento",  answer: "Para orçamento, informe o tipo de projeto, escopo e prazo desejado. Posso te orientar com valores e etapas." },
  { key: "projeto",    answer: "Desenvolvemos sites, plataformas, apps e soluções de automação. Me diga o setor ou objetivo do seu projeto." },
  { key: "site",       answer: "Criamos sites e landing pages responsivas, rápidos e otimizados para SEO e conversão." },
  { key: "landing",    answer: "Sim! Fazemos landing pages para captar leads e apresentar produtos com design moderno e performance." },
  { key: "ecommerce",  answer: "Fazemos lojas virtuais com checkout seguro, integração de pagamento e gestão de estoque." },
  { key: "app",        answer: "Trabalhamos com apps web e interfaces progressivas. Posso te ajudar a escolher a melhor solução." },
  { key: "mobile",     answer: "Nossos sites e sistemas são 100% responsivos, com ótima experiência em celular e tablet." },
  { key: "ux",         answer: "O design da AcariquaraTech foca em experiência fluida, acessível e com jornadas claras para o usuário." },
  { key: "design",     answer: "Criamos visuais modernos e funcionais, com identidade de marca e usabilidade forte." },
  { key: "velocidade", answer: "Velocidade é nosso DNA! Entregamos sites e plataformas de altíssimo desempenho." },
  { key: "performance",answer: "Otimizamos carregamento, imagens e código para que seu site rode rápido mesmo em conexões lentas." },
  { key: "seguranca",  answer: "Oferecemos boas práticas de segurança, HTTPS, validação de entrada e proteção contra ameaças comuns." },
  { key: "segurança",  answer: "Oferecemos boas práticas de segurança, HTTPS, validação de entrada e proteção contra ameaças comuns." },
  { key: "integracao", answer: "Fazemos integrações com APIs, ERPs, CRMs e serviços externos para deixar seu sistema conectado." },
  { key: "api",        answer: "Sim, integramos seu site com APIs externas para pagamentos, envios, bancos de dados e automação." },
  { key: "crm",        answer: "Podemos integrar seu sistema com CRM, ERP e dashboards para gestão mais eficiente." },
  { key: "manutencao", answer: "Também oferecemos manutenção contínua para garantir que seu site e sistema continuem estáveis." },
  { key: "suporte",    answer: "Nosso suporte resolve integrações, performance e manutenção. Descreva o problema." },
  { key: "contato",    answer: "Você pode falar com a gente por WhatsApp ou e-mail. Se quiser, posso abrir o link de contato para você." },
  { key: "whatsapp",   answer: "Clique no botão WhatsApp abaixo para falar com nossa equipe em tempo real!" },
  { key: "email",      answer: "Escreva para contato@acariquaratech.com com detalhes do projeto." },
  { key: "prazo",      answer: "Depende do escopo, mas podemos iniciar seu projeto em poucos dias e acelerar o desenvolvimento." },
  { key: "preco",      answer: "Me conte o que quer fazer e eu explico o caminho para um orçamento mais preciso." },
  { key: "blog",       answer: "Ainda não temos um blog no chat, mas posso te contar como nossos projetos funcionam e o que entregamos." },
  { key: "empresa",    answer: "A AcariquaraTech cria sistemas e sites modernos com foco em alta performance e usabilidade." },
  { key: "quais",      answer: "Nossa equipe entrega sites, apps, integrações, automação, design e consultoria digital." },
  { key: "tecnologia", answer: "Trabalhamos com tecnologias modernas para garantir velocidade, escalabilidade e segurança." },
  { key: "resultado",  answer: "Nosso foco é criar resultados reais: mais leads, mais vendas e menos travamentos." },
];

function getAutoReply(msg) {
  const t = msg.toLowerCase();
  for (const c of CANNED) if (t.includes(c.key)) return c.answer;
  const opts = [
    "Conte mais sobre seu negócio ou ideia. Estou preparado para te indicar a melhor solução para o site.",
    "Posso te ajudar com orçamento, integração, design ou performance. Qual área você quer focar?",
    "Se quiser, posso enviar o contato do nosso time técnico e comercial para conversar por WhatsApp.",
    "A AcariquaraTech cria sistemas digitais rápidos e confiáveis. Me diga o objetivo do seu projeto.",
    "Estou pronto para responder dúvidas sobre sites, plataformas, apps e automações para seu negócio.",
  ];
  return opts[Math.floor(Math.random() * opts.length)];
}

// Mouth spectrum bars — 8 bars, each with own timing
const BARS = [
  { dur: ".35s", d0: "0s" },   { dur: ".27s", d0: ".04s" },
  { dur: ".42s", d0: ".08s" }, { dur: ".31s", d0: ".01s" },
  { dur: ".38s", d0: ".06s" }, { dur: ".24s", d0: ".10s" },
  { dur: ".44s", d0: ".03s" }, { dur: ".30s", d0: ".07s" },
];

const STATIC_HEIGHTS = [6, 4, 7, 4, 6, 4, 7, 4];

/* ─────────────────────────────────────────────
   FULL ROBOT SVG
   pfx   — unique prefix for defs (avoid ID collision)
   size  — render size px
   talking / blinking / eyeX / eyeY
───────────────────────────────────────────── */
function RobotSVG({ pfx = "r", size = 120, talking = false, blinking = false, eyeX = 0, eyeY = 0 }) {
  const p = pfx;
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 120 120"
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <radialGradient id={`${p}H`} cx="40%" cy="22%" r="65%">
          <stop offset="0%"   stopColor="#1d4462" />
          <stop offset="60%"  stopColor="#0d2038" />
          <stop offset="100%" stopColor="#060f1e" />
        </radialGradient>
        <radialGradient id={`${p}E`} cx="32%" cy="28%" r="68%">
          <stop offset="0%"   stopColor="#afffff" />
          <stop offset="40%"  stopColor="#00ccee" />
          <stop offset="100%" stopColor="#005577" />
        </radialGradient>
        <linearGradient id={`${p}S`} x1="0%" y1="0%" x2="55%" y2="100%">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.15)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <radialGradient id={`${p}F`} cx="50%" cy="45%" r="55%">
          <stop offset="0%"   stopColor="#102940" />
          <stop offset="100%" stopColor="#071620" />
        </radialGradient>
      </defs>

      {/* ── ANTENNA ── */}
      <line x1="60" y1="14" x2="60" y2="4"
        stroke="rgba(0,190,228,0.65)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="60" cy="3" r="3.5" fill="#00e5ff">
        <animate attributeName="r"       values="3.5;5;3.5"   dur="1.9s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.38;1"     dur="1.9s" repeatCount="indefinite" />
      </circle>
      {/* Antenna halo */}
      <circle cx="60" cy="3" r="8" fill="none" stroke="rgba(0,229,255,0.22)">
        <animate attributeName="r"            values="6;11;6"     dur="1.9s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values="0.22;0;0.22" dur="1.9s" repeatCount="indefinite" />
      </circle>

      {/* ── HEAD SHELL ── */}
      <rect x="10" y="14" width="100" height="84" rx="18"
        fill={`url(#${p}H)`} stroke="rgba(0,175,222,0.45)" strokeWidth="1.2" />
      {/* Specular shine */}
      <rect x="13" y="17" width="94" height="42" rx="16" fill={`url(#${p}S)`} />
      {/* Top rim */}
      <rect x="14" y="14" width="92" height="2.5" rx="2" fill="rgba(255,255,255,0.09)" />
      {/* Bottom rim */}
      <rect x="14" y="95" width="92" height="2" rx="1" fill="rgba(0,175,222,0.12)" />

      {/* ── FACE RECESS ── */}
      <rect x="18" y="30" width="84" height="62" rx="12"
        fill={`url(#${p}F)`} stroke="rgba(0,140,188,0.18)" strokeWidth="0.6" />

      {/* ── LEFT EAR ── */}
      <rect x="3" y="36" width="10" height="30" rx="5"
        fill="#08182c" stroke="rgba(0,175,218,0.3)" strokeWidth="0.8" />
      <rect x="5.5" y="40" width="3.5" height="5"  rx="1.75" fill="rgba(0,220,255,0.6)" />
      <rect x="5.5" y="47" width="3.5" height="3"  rx="1.5"  fill="rgba(0,200,238,0.3)" />
      <rect x="5.5" y="52" width="3.5" height="5"  rx="1.75" fill="rgba(0,200,238,0.18)" />

      {/* ── RIGHT EAR ── */}
      <rect x="107" y="36" width="10" height="30" rx="5"
        fill="#08182c" stroke="rgba(0,175,218,0.3)" strokeWidth="0.8" />
      <rect x="111" y="40" width="3.5" height="5"  rx="1.75" fill="rgba(0,220,255,0.6)" />
      <rect x="111" y="47" width="3.5" height="3"  rx="1.5"  fill="rgba(0,200,238,0.3)" />
      <rect x="111" y="52" width="3.5" height="5"  rx="1.75" fill="rgba(0,200,238,0.18)" />

      {/* ── FOREHEAD VISOR ── */}
      <rect x="22" y="32" width="76" height="10" rx="4"
        fill="rgba(1,10,20,0.93)" stroke="rgba(0,170,215,0.2)" strokeWidth="0.6" />
      <rect x="24" y="34" width="72" height="6" rx="3" fill="rgba(0,150,200,0.07)" />
      {/* Scanning beam */}
      <rect x="26" y="35.5" width="20" height="3" rx="1.5" fill="rgba(0,220,255,0.52)">
        <animate attributeName="x" values="26;72;26" dur="2.6s" repeatCount="indefinite" />
      </rect>

      {/* ── LEFT EYE ── */}
      <rect x="20" y="46" width="36" height="26" rx="9"
        fill="#010a18" stroke="rgba(0,175,218,0.55)" strokeWidth="0.8" />
      <rect x="22" y="48" width="32" height="22" rx="7" fill="rgba(0,130,195,0.1)" />
      {blinking ? (
        <rect x="20" y="57" width="36" height="3" rx="1.5" fill="#010a18" />
      ) : (
        <>
          <rect x={23 + eyeX} y={49 + eyeY} width="30" height="20" rx="6" fill={`url(#${p}E)`}>
            <animate attributeName="opacity" values="1;0.78;1" dur="3.2s" repeatCount="indefinite" />
          </rect>
          {/* Pupil */}
          <rect x={30 + eyeX} y={54 + eyeY} width="16" height="10" rx="3" fill="rgba(0,10,22,0.84)" />
          {/* Highlight */}
          <ellipse cx={30 + eyeX} cy={52 + eyeY} rx="6" ry="3.5" fill="rgba(255,255,255,0.3)" />
          {/* Eye scan line */}
          <rect x={23 + eyeX} y={54 + eyeY} width="30" height="1" rx="0.5" fill="rgba(0,220,255,0.16)">
            <animate attributeName="y"
              values={`${49 + eyeY};${67 + eyeY};${49 + eyeY}`}
              dur="2.3s" repeatCount="indefinite" />
          </rect>
        </>
      )}

      {/* ── RIGHT EYE ── */}
      <rect x="64" y="46" width="36" height="26" rx="9"
        fill="#010a18" stroke="rgba(0,175,218,0.55)" strokeWidth="0.8" />
      <rect x="66" y="48" width="32" height="22" rx="7" fill="rgba(0,130,195,0.1)" />
      {blinking ? (
        <rect x="64" y="57" width="36" height="3" rx="1.5" fill="#010a18" />
      ) : (
        <>
          <rect x={67 + eyeX} y={49 + eyeY} width="30" height="20" rx="6" fill={`url(#${p}E)`}>
            <animate attributeName="opacity" values="1;0.78;1" dur="3.2s" begin="0.5s" repeatCount="indefinite" />
          </rect>
          <rect x={74 + eyeX} y={54 + eyeY} width="16" height="10" rx="3" fill="rgba(0,10,22,0.84)" />
          <ellipse cx={74 + eyeX} cy={52 + eyeY} rx="6" ry="3.5" fill="rgba(255,255,255,0.3)" />
          <rect x={67 + eyeX} y={54 + eyeY} width="30" height="1" rx="0.5" fill="rgba(0,220,255,0.16)">
            <animate attributeName="y"
              values={`${49 + eyeY};${67 + eyeY};${49 + eyeY}`}
              dur="2.3s" begin="0.6s" repeatCount="indefinite" />
          </rect>
        </>
      )}

      {/* ── NOSE STRIP ── */}
      <rect x="52" y="76" width="16" height="4" rx="2" fill="rgba(0,128,172,0.25)" />
      <circle cx="56.5" cy="78" r="1.2" fill="rgba(0,210,242,0.45)" />
      <circle cx="63.5" cy="78" r="1.2" fill="rgba(0,210,242,0.45)" />

      {/* ── MOUTH ── */}
      <rect x="22" y="82" width="76" height="22" rx="8"
        fill="#010a18" stroke="rgba(0,165,212,0.4)" strokeWidth="0.8" />
      {/* Inner mouth highlight */}
      <rect x="24" y="84" width="72" height="2" rx="1" fill="rgba(0,180,225,0.08)" />

      {/* Spectrum bars */}
      {BARS.map(({ dur, d0 }, i) =>
        talking ? (
          <rect key={i} x={26 + i * 9} width="6" rx="3"
            fill={`rgba(0,${182 + i * 8},228,0.88)`}>
            <animate attributeName="height" values="2;14;3;13;2"
              dur={dur} begin={d0} repeatCount="indefinite" />
            <animate attributeName="y" values="87;80;86.5;80.5;87"
              dur={dur} begin={d0} repeatCount="indefinite" />
          </rect>
        ) : (
          <rect key={i} x={26 + i * 9} y="87" width="6"
            height={STATIC_HEIGHTS[i]} rx="2"
            fill={`rgba(0,168,218,${0.18 + (i % 2) * 0.1})`} />
        )
      )}

      {/* ── CHEEK LEDs ── */}
      <circle cx="24" cy="85" r="2.5" fill="#00e5ff">
        <animate attributeName="opacity" values="0.85;0.22;0.85" dur="2.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="96" cy="85" r="2.5" fill="#00e5ff">
        <animate attributeName="opacity" values="0.85;0.22;0.85" dur="2.2s" begin="1.1s" repeatCount="indefinite" />
      </circle>

      {/* ── NECK ── */}
      <rect x="44" y="98" width="32" height="15" rx="5"
        fill="#081828" stroke="rgba(0,165,212,0.22)" strokeWidth="0.7" />
      <rect x="49" y="100" width="6" height="11" rx="3" fill="rgba(0,190,228,0.18)" />
      <rect x="57" y="100" width="6" height="11" rx="3" fill="rgba(0,190,228,0.12)" />
      <rect x="65" y="100" width="6" height="11" rx="3" fill="rgba(0,190,228,0.18)" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   MINI BOT (message icon)
───────────────────────────────────────────── */
function MiniBot({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 26" style={{ display: "block" }}>
      <rect x="3" y="6" width="18" height="15" rx="4.5"
        fill="#0d2038" stroke="rgba(0,200,235,0.55)" strokeWidth="0.8" />
      <rect x="5.5" y="9"  width="5" height="5" rx="1.5" fill="#00ccee" />
      <rect x="13.5" y="9" width="5" height="5" rx="1.5" fill="#00ccee" />
      <rect x="7" y="16"  width="10" height="2.5" rx="1.25" fill="rgba(0,200,235,0.5)" />
      <line x1="12" y1="6" x2="12" y2="2.5"
        stroke="rgba(0,200,235,0.55)" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="12" cy="1.8" r="1.5" fill="#00e5ff">
        <animate attributeName="opacity" values="1;0.4;1" dur="1.8s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

/* ─────────────────────────────────────────────
   FLOATING BUTTON
───────────────────────────────────────────── */
function FloatButton({ open, onClick }) {
  const [blink, setBlink]   = useState(false);
  const [hov, setHov]       = useState(false);
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });

  // Blink timer
  useEffect(() => {
    let to;
    const run = () => {
      setBlink(true);
      to = setTimeout(() => setBlink(false), 130);
    };
    const id = setInterval(run, 3200 + Math.random() * 2000);
    return () => { clearInterval(id); clearTimeout(to); };
  }, []);

  // Eye tracking (mouse position → pupil direction)
  useEffect(() => {
    const fn = (e) => {
      const x = Math.max(-2.5, Math.min(2.5, (e.clientX / window.innerWidth  - 0.5) * 6));
      const y = Math.max(-2,   Math.min(2,   (e.clientY / window.innerHeight - 0.5) * 4));
      setEyePos({ x, y });
    };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      aria-label="Abrir assistente ARIA"
      style={{
        position: "relative", width: 78, height: 78,
        borderRadius: "50%", border: "none", cursor: "pointer",
        background: "linear-gradient(145deg, #0e2a44, #060f1e)",
        boxShadow: hov
          ? "0 0 0 2px rgba(0,229,255,0.7), 0 0 36px rgba(0,229,255,0.35), 0 22px 60px rgba(0,0,0,0.6)"
          : "0 0 0 1.5px rgba(0,229,255,0.35), 0 0 20px rgba(0,229,255,0.12), 0 16px 48px rgba(0,0,0,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "box-shadow 0.3s, transform 0.2s",
        transform: hov ? "scale(1.1)" : "scale(1)",
        animation: open ? "none" : "aria_float 3.5s ease-in-out infinite",
        overflow: "visible",
      }}
    >
      {/* Outer dashed orbit ring */}
      <div style={{
        position: "absolute", inset: -9, borderRadius: "50%", pointerEvents: "none",
        border: "1px dashed rgba(0,229,255,0.2)",
        animation: "aria_orbit 10s linear infinite",
      }}>
        <div style={{
          position: "absolute", top: -4, left: "50%", marginLeft: -4,
          width: 8, height: 8, borderRadius: "50%",
          background: "#00e5ff", boxShadow: "0 0 10px #00e5ff",
        }} />
      </div>
      {/* Inner dotted counter-orbit ring */}
      <div style={{
        position: "absolute", inset: -15, borderRadius: "50%", pointerEvents: "none",
        border: "0.5px dotted rgba(0,229,255,0.09)",
        animation: "aria_orbit 16s linear infinite reverse",
      }}>
        <div style={{
          position: "absolute", bottom: -3, left: "50%", marginLeft: -3,
          width: 6, height: 6, borderRadius: "50%",
          background: "rgba(0,200,240,0.65)", boxShadow: "0 0 6px rgba(0,200,240,0.65)",
        }} />
      </div>

      {/* Robot face */}
      <div style={{ marginTop: -2, pointerEvents: "none" }}>
        <RobotSVG pfx="btn" size={64} blinking={blink} eyeX={eyePos.x} eyeY={eyePos.y} />
      </div>

      {/* Notification ping */}
      {!open && (
        <span style={{
          position: "absolute", top: 7, right: 7, width: 11, height: 11,
          borderRadius: "50%", background: "#00e5ff", boxShadow: "0 0 10px #00e5ff",
          animation: "aria_ping 2s ease-in-out infinite",
        }} />
      )}
    </button>
  );
}

/* ─────────────────────────────────────────────
   TYPING INDICATOR
───────────────────────────────────────────── */
function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 5, padding: "10px 14px", alignItems: "center" }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          width: 6, height: 6, borderRadius: "50%", background: "#00ccee",
          display: "inline-block",
          animation: `aria_dot 1.1s ${i * 0.18}s ease-in-out infinite`,
        }} />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   CHAT WIDGET
───────────────────────────────────────────── */
function ChatWidget() {
  const [open, setOpen]         = useState(false);
  const [input, setInput]       = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Olá! Sou ARIA, a assistente IA da AcariquaraTech. Em que posso ajudar?" },
  ]);
  const [typing, setTyping]     = useState(false);
  const [talking, setTalking]   = useState(false);
  const [hBlink, setHBlink]     = useState(false);
  const bottomRef = useRef(null);
  const wa = "https://wa.me/5511999999999?text=Ol%C3%A1%20AcariquaraTech!";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // Header robot blink when chat is open
  useEffect(() => {
    if (!open) return;
    let to;
    const id = setInterval(() => {
      setHBlink(true);
      to = setTimeout(() => setHBlink(false), 130);
    }, 3500 + Math.random() * 2000);
    return () => { clearInterval(id); clearTimeout(to); };
  }, [open]);

  const send = () => {
    const msg = input.trim();
    if (!msg) return;
    setMessages(m => [...m, { from: "user", text: msg }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setTalking(true);
      setMessages(m => [...m, { from: "bot", text: getAutoReply(msg) }]);
      setTimeout(() => setTalking(false), 2000);
    }, 900 + Math.random() * 600);
  };

  return (
    <>
      <style>{`
        @keyframes aria_float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes aria_orbit  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes aria_ping   { 0%,100%{transform:scale(1);opacity:1} 55%{transform:scale(2);opacity:0} }
        @keyframes aria_dot    { 0%,80%,100%{transform:translateY(0);opacity:.38} 40%{transform:translateY(-7px);opacity:1} }
        @keyframes aria_up     { from{opacity:0;transform:translateY(18px) scale(.96)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes aria_msg    { from{opacity:0;transform:translateY(9px)} to{opacity:1;transform:translateY(0)} }
        @keyframes aria_scan   { 0%{transform:translateY(-80px)} 100%{transform:translateY(500px)} }
        @keyframes aria_border { 0%,100%{opacity:.5} 50%{opacity:1} }
        .aria-input::placeholder { color:rgba(0,190,228,0.32); }
      `}</style>

      <div style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 9999,
        display: "flex", flexDirection: "column", alignItems: "flex-end",
      }}>

        {/* ── CHAT PANEL ── */}
        {open && (
          <div style={{
            marginBottom: 18,
            width: "min(400px, calc(100vw - 32px))",
            borderRadius: 24,
            background: "linear-gradient(165deg, #070f1d 0%, #040c18 100%)",
            border: "1px solid rgba(0,200,235,0.22)",
            boxShadow: "0 44px 110px rgba(0,0,0,0.75), 0 0 0 1px rgba(0,200,235,0.06)",
            overflow: "hidden",
            animation: "aria_up 0.38s cubic-bezier(0.16,1,0.3,1) both",
            position: "relative",
          }}>

            {/* Background scanline sweep */}
            <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
              <div style={{
                position: "absolute", left: 0, right: 0, height: 90,
                background: "linear-gradient(180deg, transparent, rgba(0,200,235,0.024), transparent)",
                animation: "aria_scan 5.5s linear infinite",
              }} />
            </div>

            {/* Corner accent dots */}
            {[[14, 14], [14, "auto"], ["auto", 14], ["auto", "auto"]].map(([t, r], i) => (
              <div key={i} style={{
                position: "absolute",
                top: t === "auto" ? "auto" : t,
                right: r === "auto" ? "auto" : r,
                bottom: t === "auto" ? 14 : "auto",
                left: r === "auto" ? 14 : "auto",
                width: 4, height: 4, borderRadius: "50%",
                background: "rgba(0,200,235,0.35)",
                zIndex: 1,
              }} />
            ))}

            {/* ── HEADER ── */}
            <div style={{
              position: "relative", zIndex: 2,
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "18px 20px",
              borderBottom: "1px solid rgba(0,200,235,0.1)",
              background: "rgba(0,200,235,0.025)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {/* Robot portrait box */}
                <div style={{
                  width: 58, height: 58, borderRadius: 17, flexShrink: 0,
                  background: "rgba(0,200,235,0.07)",
                  border: "1px solid rgba(0,200,235,0.24)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  overflow: "visible",
                }}>
                  <RobotSVG pfx="hdr" size={52} talking={talking} blinking={hBlink} />
                </div>
                <div>
                  <p style={{
                    fontFamily: '"Courier New",monospace', fontSize: 9,
                    letterSpacing: "0.22em", textTransform: "uppercase",
                    color: "rgba(0,200,235,0.48)", margin: 0,
                  }}>
                    AcariquaraTech
                  </p>
                  <p style={{
                    fontFamily: "Georgia,serif", fontSize: 17, fontWeight: 700,
                    color: "#d6f2ff", margin: "2px 0 0", letterSpacing: "-0.02em",
                  }}>
                    ARIA
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 4 }}>
                    <span style={{
                      width: 6, height: 6, borderRadius: "50%",
                      background: "#00e5ff", boxShadow: "0 0 7px #00e5ff", display: "inline-block",
                      animation: "aria_border 2s ease-in-out infinite",
                    }} />
                    <span style={{
                      fontFamily: '"Courier New",monospace', fontSize: 9,
                      color: "rgba(0,200,235,0.48)", letterSpacing: "0.1em",
                    }}>online</span>
                  </div>
                </div>
              </div>

              <button onClick={() => setOpen(false)}
                aria-label="Fechar"
                style={{
                  width: 34, height: 34, borderRadius: 10, cursor: "pointer",
                  border: "1px solid rgba(0,200,235,0.16)",
                  background: "rgba(0,200,235,0.05)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(0,200,235,0.6)", transition: "background 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(0,200,235,0.14)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(0,200,235,0.05)"}
              >
                <X size={14} />
              </button>
            </div>

            {/* ── MESSAGES ── */}
            <div style={{
              position: "relative", zIndex: 2,
              maxHeight: 310, overflowY: "auto",
              padding: "16px 16px 8px",
              display: "flex", flexDirection: "column", gap: 10,
            }}>
              {messages.map((msg, i) => (
                <div key={i} style={{
                  display: "flex",
                  justifyContent: msg.from === "user" ? "flex-end" : "flex-start",
                  animation: "aria_msg 0.28s ease both",
                }}>
                  {msg.from === "bot" && (
                    <div style={{ marginRight: 8, marginTop: 3, flexShrink: 0 }}>
                      <MiniBot size={22} />
                    </div>
                  )}
                  <div style={{
                    maxWidth: "78%", padding: "9px 14px",
                    borderRadius: msg.from === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                    background: msg.from === "user"
                      ? "rgba(0,200,235,0.12)"
                      : "rgba(255,255,255,0.05)",
                    border: msg.from === "user"
                      ? "1px solid rgba(0,200,235,0.25)"
                      : "1px solid rgba(255,255,255,0.08)",
                    fontFamily: "Georgia,serif", fontSize: 13, lineHeight: 1.65,
                    color: msg.from === "user" ? "#a5edff" : "#cae8f5",
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {typing && (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <MiniBot size={22} />
                  <div style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "4px 16px 16px 16px",
                  }}>
                    <TypingDots />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* ── INPUT AREA ── */}
            <div style={{
              position: "relative", zIndex: 2,
              padding: "12px 16px 16px",
              borderTop: "1px solid rgba(0,200,235,0.09)",
              background: "rgba(0,0,0,0.22)",
            }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                <input
                  className="aria-input"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && (e.preventDefault(), send())}
                  placeholder="Digite sua mensagem…"
                  style={{
                    flex: 1,
                    background: "rgba(0,200,235,0.04)",
                    border: "1px solid rgba(0,200,235,0.16)",
                    borderRadius: 12, padding: "10px 14px",
                    fontFamily: "Georgia,serif", fontSize: 13,
                    color: "#cae8f5", outline: "none",
                    transition: "border-color 0.22s",
                  }}
                  onFocus={e => e.target.style.borderColor = "rgba(0,200,235,0.52)"}
                  onBlur={e  => e.target.style.borderColor = "rgba(0,200,235,0.16)"}
                />
                <button onClick={send} style={{
                  width: 42, height: 42, borderRadius: 12, border: "none", cursor: "pointer",
                  background: "linear-gradient(135deg, #00a8c2, #00e5ff)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  boxShadow: "0 4px 18px rgba(0,200,235,0.38)", color: "#04111f",
                  transition: "transform 0.15s, box-shadow 0.15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.08)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,200,235,0.55)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)";    e.currentTarget.style.boxShadow = "0 4px 18px rgba(0,200,235,0.38)"; }}
                >
                  <Send size={16} />
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <a href={wa} target="_blank" rel="noreferrer" style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  padding: "8px 12px", borderRadius: 10, textDecoration: "none",
                  border: "1px solid rgba(0,200,235,0.22)",
                  background: "rgba(0,200,235,0.07)",
                  fontFamily: '"Courier New",monospace', fontSize: 10,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: "#65e4ff", transition: "background 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(0,200,235,0.16)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(0,200,235,0.07)"}
                >
                  <Phone size={12} /> WhatsApp
                </a>
                <a href="mailto:contato@acariquaratech.com" style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  padding: "8px 12px", borderRadius: 10, textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.04)",
                  fontFamily: '"Courier New",monospace', fontSize: 10,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: "rgba(200,232,242,0.62)", transition: "background 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.09)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}
                >
                  <Mail size={12} /> E-mail
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ── FLOATING BUTTON ── */}
        <FloatButton open={open} onClick={() => setOpen(v => !v)} />
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   DEMO PAGE WRAPPER
───────────────────────────────────────────── */
export default function App() {
  return (
    <div style={{
      width: "100vw", height: "100vh", overflow: "hidden", position: "relative",
      background: "radial-gradient(ellipse at 30% 40%, #0a1a2e 0%, #060c18 60%, #030810 100%)",
      fontFamily: "sans-serif",
    }}>
      {/* Grid overlay */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.045 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pg" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M44 0L0 0 0 44" fill="none" stroke="#00e5ff" strokeWidth="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pg)" />
      </svg>

      {/* Hero text */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        textAlign: "center", pointerEvents: "none", userSelect: "none",
      }}>
        <div style={{
          fontFamily: '"Courier New",monospace',
          color: "rgba(0,200,235,0.1)", fontSize: "clamp(32px,7vw,80px)",
          fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1,
        }}>
          ACARIQUARA<br />TECH
        </div>
        <div style={{
          fontFamily: "Georgia,serif",
          color: "rgba(0,200,235,0.065)", fontSize: 13,
          marginTop: 12, letterSpacing: "0.28em", textTransform: "uppercase",
        }}>
          Assistente IA disponível
        </div>
      </div>

      {/* The widget */}
      <ChatWidget />
    </div>
  );
}
