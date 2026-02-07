import { motion } from 'framer-motion';
import { Brain, Cpu, Zap, Type, Settings, Shield, Package, Layers } from 'lucide-react';

const iconMap = {
  brain: Brain,
  cpu: Cpu,
  zap: Zap,
  type: Type,
  settings: Settings,
  shield: Shield,
  package: Package,
  layers: Layers,
};

const colorMap = {
  blue: {
    active: 'border-glow-blue bg-blue-500/10 text-blue-400 glow-blue',
    inactive: 'border-slate-600/30 text-muted hover:border-slate-500 hover:text-soft-white hover:bg-deep/50',
    dot: 'bg-blue-500',
    text: 'text-blue-400',
  },
  purple: {
    active: 'border-glow-purple bg-purple-500/10 text-purple-400 glow-purple',
    inactive: 'border-slate-600/30 text-muted hover:border-slate-500 hover:text-soft-white hover:bg-deep/50',
    dot: 'bg-purple-500',
    text: 'text-purple-400',
  },
  emerald: {
    active: 'border-glow-emerald bg-emerald-500/10 text-emerald-400 glow-emerald',
    inactive: 'border-slate-600/30 text-muted hover:border-slate-500 hover:text-soft-white hover:bg-deep/50',
    dot: 'bg-emerald-500',
    text: 'text-emerald-400',
  },
  amber: {
    active: 'border-glow-amber bg-amber-500/10 text-amber-400 glow-amber',
    inactive: 'border-slate-600/30 text-muted hover:border-slate-500 hover:text-soft-white hover:bg-deep/50',
    dot: 'bg-amber-500',
    text: 'text-amber-400',
  },
  rose: {
    active: 'border-glow-rose bg-rose-500/10 text-rose-400 glow-rose',
    inactive: 'border-slate-600/30 text-muted hover:border-slate-500 hover:text-soft-white hover:bg-deep/50',
    dot: 'bg-rose-500',
    text: 'text-rose-400',
  },
  cyan: {
    active: 'border-glow-cyan bg-cyan-500/10 text-cyan-400 glow-cyan',
    inactive: 'border-slate-600/30 text-muted hover:border-slate-500 hover:text-soft-white hover:bg-deep/50',
    dot: 'bg-cyan-500',
    text: 'text-cyan-400',
  },
};

export default function ChapterNav({ chapters, activeChapter, onSelect, progress }) {
  return (
    <div className="flex flex-col gap-2">
      {chapters.map((chapter) => {
        const Icon = iconMap[chapter.icon] || Brain;
        const colors = colorMap[chapter.color] || colorMap.blue;
        const isActive = activeChapter === chapter.id;
        const chapterProgress = progress[chapter.id] || { viewed: 0, total: chapter.cards.length };
        const progressPct = Math.round((chapterProgress.viewed / chapterProgress.total) * 100);

        return (
          <motion.button
            key={chapter.id}
            onClick={() => onSelect(chapter.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full text-left p-3 rounded-xl border transition-all duration-200 ${
              isActive ? colors.active : colors.inactive
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${
                isActive ? 'bg-white/10' : 'bg-slate-700/50'
              }`}>
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${isActive ? colors.text : 'text-muted'}`}>
                    {String(chapter.id).padStart(2, '0')}
                  </span>
                  <h3 className="text-sm font-medium truncate">{chapter.title}</h3>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-1 rounded-full bg-slate-700/50 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className={`h-full rounded-full ${colors.dot}`}
                    />
                  </div>
                  <span className="text-xs text-muted flex-shrink-0">
                    {chapterProgress.viewed}/{chapterProgress.total}
                  </span>
                </div>
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
