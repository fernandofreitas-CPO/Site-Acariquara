import { motion, useReducedMotion } from 'motion/react';
import { Minus, Square, X } from 'lucide-react';
import { easeOutExpo, reduceMotionVariant } from '@/lib/motion';

export default function FloatingWindow({
  title = 'window',
  children,
  className = '',
  delay = 0,
  floating = true,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotionVariant(shouldReduceMotion, { opacity: 0, scale: 0.96, y: 28 })}
      whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.54,
        ease: easeOutExpo,
        delay,
      }}
      whileHover={!shouldReduceMotion && floating ? { y: -4, transition: { duration: 0.26, ease: easeOutExpo } } : undefined}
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
