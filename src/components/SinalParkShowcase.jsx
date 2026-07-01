import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Monitor, Zap, Database, Globe, Server, Play, Pause } from 'lucide-react';

export default function SinalParkShowcase({ isOpen, onClose, caseData }) {
  const screens = caseData.screens?.length
    ? caseData.screens
    : [
        {
          id: 'overview',
          title: caseData.name || 'Preview',
          desc: caseData.desc || '',
          tags: [caseData.category || 'Overview'],
          img: caseData.previewImg || 'https://placehold.co/900x520/111827/ffffff?text=Preview',
        },
      ];

  const activityMetric = caseData.metrics?.responsividade
    ? { label: 'Responsividade', value: caseData.metrics.responsividade }
    : { label: 'Usuários', value: caseData.metrics?.users || '-' };

  const stats = [
    { label: 'Uptime', value: caseData.metrics?.uptime || '-', icon: Server },
    { label: 'Latência', value: caseData.metrics?.latency || '-', icon: Zap },
    { ...activityMetric, icon: Globe },
    { label: 'Módulos', value: caseData.modules?.length ? `${caseData.modules.length}` : '-', icon: Database },
  ];

  const stack = caseData.stack || [];
  const videoRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoTime, setVideoTime] = useState('00:00');
  const [videoDuration, setVideoDuration] = useState('00:00');

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds <= 0) {
      return '00:00';
    }
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const prev = () => setActiveIdx(i => (i - 1 + screens.length) % screens.length);
  const next = () => setActiveIdx(i => (i + 1) % screens.length);

  const active = screens[activeIdx];

  useEffect(() => {
    if (!active.video) {
      return;
    }
    const video = videoRef.current;
    if (!video) {
      return;
    }
    video.muted = true;
    video.loop = true;
    if (isVideoPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active.video, isVideoPlaying]);

  useEffect(() => {
    setIsVideoPlaying(true);
    setVideoProgress(0);
    setVideoTime('00:00');
    setVideoDuration('00:00');
  }, [active.id]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: 'rgba(10,11,15,0.96)', backdropFilter: 'blur(20px)' }}
        >
          <motion.div
            initial={{ scale: 0.9, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 40 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-2xl border border-primary/20 bg-[#10141E]"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-border/30 bg-[#10141E]/95 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <Monitor className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-lg text-foreground">{caseData.name}</h2>
                  <p className="font-mono text-[10px] text-primary uppercase tracking-widest">
                    {caseData.category || 'Sistema'} · {caseData.status === 'Production' ? 'Em Produção' : caseData.status || 'Ativo'}
                  </p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="glass rounded-xl p-3 text-center border border-primary/10">
                    <s.icon className="w-4 h-4 text-primary mx-auto mb-1" />
                    <div className="font-mono text-lg font-bold text-primary">{s.value}</div>
                    <div className="font-mono text-[10px] text-muted-foreground uppercase">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Main showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                {/* Screen preview */}
                <div className="lg:col-span-3 space-y-3">
                  <div className="relative rounded-xl overflow-hidden border border-border/30 bg-black/40 group">
                    <AnimatePresence mode="wait">
                      {active.video ? (
                        <motion.div
                          key={active.id + '-video'}
                          initial={{ opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{ duration: 0.35 }}
                          className="relative"
                        >
                          <video
                            ref={videoRef}
                            src={active.video}
                            poster={active.img}
                            preload="metadata"
                            autoPlay
                            muted
                            loop
                            playsInline
                            onTimeUpdate={(event) => {
                              const current = event.currentTarget.currentTime;
                              const duration = event.currentTarget.duration || 0;
                              setVideoProgress(duration ? (current / duration) * 100 : 0);
                              setVideoTime(formatTime(current));
                              setVideoDuration(formatTime(duration));
                            }}
                            onLoadedMetadata={(event) => {
                              const duration = event.currentTarget.duration || 0;
                              setVideoDuration(formatTime(duration));
                            }}
                            className="w-full h-auto object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-black/40 p-3">
                            <div className="flex items-center justify-between text-[10px] text-white/80 uppercase tracking-[0.2em] mb-2">
                              <span>{videoTime}</span>
                              <span>{videoDuration}</span>
                            </div>
                            <div className="h-1 rounded-full bg-white/20 overflow-hidden">
                              <div className="h-full rounded-full bg-primary" style={{ width: `${videoProgress}%` }} />
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              setIsVideoPlaying((prevState) => !prevState);
                            }}
                            className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-black/70 px-3 py-2 text-white border border-white/15 hover:bg-white/10 transition-colors"
                          >
                            {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                            <span className="text-[11px] uppercase tracking-[0.2em]">
                              {isVideoPlaying ? 'Pause' : 'Play'}
                            </span>
                          </button>
                        </motion.div>
                      ) : (
                        <motion.img
                          key={active.id}
                          initial={{ opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{ duration: 0.35 }}
                          src={active.img}
                          alt={active.title}
                          className="w-full h-auto object-cover"
                        />
                      )}
                    </AnimatePresence>
                    {/* Nav arrows */}
                    <button
                      onClick={prev}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-border/40 flex items-center justify-center text-foreground hover:bg-primary/20 hover:border-primary/40 transition-all"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={next}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-border/40 flex items-center justify-center text-foreground hover:bg-primary/20 hover:border-primary/40 transition-all"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    {/* Screen counter */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {screens.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveIdx(i)}
                          className={`h-1.5 rounded-full transition-all ${i === activeIdx ? 'w-6 bg-primary' : 'w-1.5 bg-white/30 hover:bg-white/50'}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Active screen info */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id + '-info'}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="glass rounded-xl p-4 border border-border/20"
                    >
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {active.tags.map(t => (
                          <span key={t} className="px-2 py-0.5 rounded font-mono text-[10px] bg-primary/10 text-primary border border-primary/20 uppercase tracking-wider">
                            {t}
                          </span>
                        ))}
                      </div>
                      <h3 className="font-display text-lg text-foreground mb-1">{active.title}</h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{active.desc}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Screen list */}
                <div className="lg:col-span-2 space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
                    // Módulos do Sistema
                  </p>
                  {screens.map((s, i) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveIdx(i)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-all flex items-center gap-3 ${
                        i === activeIdx
                          ? 'bg-primary/10 border-primary/40 text-foreground'
                          : 'bg-white/[0.02] border-border/20 text-muted-foreground hover:border-primary/20 hover:text-foreground'
                      }`}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${i === activeIdx ? 'bg-primary' : 'bg-border'}`} />
                      <span className="font-mono text-xs">{s.title}</span>
                    </button>
                  ))}

                  {/* Tech stack */}
                  <div className="mt-4 pt-4 border-t border-border/20">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">// Stack</p>
                    <div className="flex flex-wrap gap-1.5">
                      {stack.map((t) => (
                        <span key={t} className="px-2 py-1 rounded font-mono text-[10px] bg-accent/10 text-accent border border-accent/20 uppercase">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="font-mono text-[10px] text-green-500 uppercase tracking-wider">
                        Em Produção · {caseData.deployed || 'AWS Edge'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
