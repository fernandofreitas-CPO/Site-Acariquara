import { useState, useEffect } from 'react';
import { Activity, Code2 } from 'lucide-react';

function AnimatedNumber({ value, label, icon: Icon, animated = true, suffix = '+' }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!animated) {
      setDisplay(value);
      return undefined;
    }

    const interval = setInterval(() => {
      setDisplay((prev) => prev + Math.floor(Math.random() * 3));
    }, 2000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, [animated, value]);

  const formatted = display >= 1000000
    ? (display / 1000000).toFixed(2) + 'M'
    : display >= 1000
    ? (display / 1000).toFixed(1) + 'K'
    : display.toString();

  return (
    <div className="flex items-center gap-2">
      <Icon className="w-3.5 h-3.5 text-primary" />
      <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
        {label}:
      </span>
      <span className="font-mono text-sm text-primary font-bold tabular-nums">
        {formatted}{suffix}
      </span>
    </div>
  );
}

export default function LiveCounter() {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
      <AnimatedNumber value={3} label="Sistemas Ativos" icon={Activity} animated={false} suffix="" />
      <AnimatedNumber value={1247832} label="Linhas de Código" icon={Code2} />
    </div>
  );
}
