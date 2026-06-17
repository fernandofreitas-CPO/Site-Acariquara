import { motion } from 'framer-motion';
import { Minus, Square, X } from 'lucide-react';

export default function FloatingWindow({
  title = 'window',
  children,
  className = '',
  delay = 0,
  floating = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
        delay,
      }}
      whileHover={floating ? { y: -4, transition: { duration: 0.3 } } : undefined}
      className={`glass-strong rounded-xl overflow-hidden shadow-[0_8px_48px_rgba(0,0,0,0.6)] ${className}`}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/40">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <div className="w-3 h-3 rounded-full bg-primary/80" />
          </div>
          <span className="font-mono text-xs text-muted-foreground ml-2 tracking-wider uppercase">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Minus className="w-3.5 h-3.5" />
          <Square className="w-3 h-3" />
          <X className="w-3.5 h-3.5" />
        </div>
      </div>
      {/* Content */}
      <div className="p-5">
        {children}
      </div>
    </motion.div>
  );
}