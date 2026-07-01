import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
const consentKey = 'acariquara-analytics-consent';

function enableAnalytics() {
  if (!measurementId || document.querySelector(`script[data-ga-id="${measurementId}"]`)) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.dataset.gaId = measurementId;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { send_page_view: false, anonymize_ip: true });
}

export default function AnalyticsConsent() {
  const { pathname, search } = useLocation();
  const [consent, setConsent] = useState(() => measurementId ? localStorage.getItem(consentKey) : 'disabled');

  useEffect(() => {
    if (consent === 'granted') enableAnalytics();
  }, [consent]);

  useEffect(() => {
    if (consent !== 'granted' || !window.gtag) return;
    window.gtag('event', 'page_view', {
      page_path: `${pathname}${search}`,
      page_title: document.title,
      page_location: window.location.href,
    });
  }, [consent, pathname, search]);

  if (!measurementId || consent) return null;

  const choose = value => {
    localStorage.setItem(consentKey, value);
    setConsent(value);
  };

  return (
    <aside aria-label="Preferências de medição" className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-xl rounded-2xl border border-cyan-200/20 bg-[#111827]/95 p-5 shadow-2xl backdrop-blur-2xl">
      <p className="font-semibold text-white">Medição de navegação</p>
      <p className="mt-2 text-sm leading-6 text-slate-300">Com sua permissão, usamos medição para entender quais páginas são úteis. Você pode continuar sem aceitar.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose('granted')} className="public-button public-button-compact">Permitir medição</button>
        <button type="button" onClick={() => choose('denied')} className="public-button-secondary public-button-compact">Continuar sem medir</button>
        <a href="/privacidade/" className="self-center text-xs text-cyan-200 hover:text-white">Ver privacidade</a>
      </div>
    </aside>
  );
}
