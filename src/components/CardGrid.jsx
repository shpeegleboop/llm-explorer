import { motion } from 'framer-motion';
import { RotateCcw, Lightbulb, HelpCircle, Play } from 'lucide-react';

const typeIcons = {
  concept: <Lightbulb size={14} />,
  analogy: <RotateCcw size={14} />,
  quiz: <HelpCircle size={14} />,
};

const typeLabels = {
  concept: 'Concept',
  analogy: 'Analogy',
  quiz: 'Quiz',
};

const diffColors = {
  beginner: 'text-emerald-400',
  intermediate: 'text-amber-400',
  advanced: 'text-rose-400',
};

const colorBorders = {
  blue: 'hover:border-blue-500/30',
  purple: 'hover:border-purple-500/30',
  emerald: 'hover:border-emerald-500/30',
  amber: 'hover:border-amber-500/30',
  rose: 'hover:border-rose-500/30',
  cyan: 'hover:border-cyan-500/30',
};

export default function CardGrid({ cards, chapter, onCardClick, viewedCards }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-soft-white">{chapter.title}</h2>
          <p className="text-sm text-muted mt-1">{chapter.subtitle}</p>
        </div>
        <button
          onClick={() => onCardClick(0, true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-glow-blue/10 border border-glow-blue/30 text-blue-400 hover:bg-glow-blue/20 transition-all text-sm font-medium"
        >
          <Play size={14} />
          <span className="hidden sm:inline">Start Slideshow</span>
          <span className="sm:hidden">Play</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, index) => {
          const isViewed = viewedCards.has(card.id);
          return (
            <motion.button
              key={card.id}
              onClick={() => onCardClick(index)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`group text-left p-5 rounded-xl border border-slate-600/20 bg-deep/50 ${
                colorBorders[chapter.color]
              } transition-all duration-200 relative overflow-hidden`}
            >
              {isViewed && (
                <div className="absolute top-3 right-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
              )}

              <div className="flex items-center gap-2 mb-3">
                <span className="text-muted group-hover:text-soft-white transition-colors">
                  {typeIcons[card.type]}
                </span>
                <span className="text-xs font-medium text-muted uppercase tracking-wider">
                  {typeLabels[card.type]}
                </span>
                {card.difficulty && (
                  <span className={`text-xs ${diffColors[card.difficulty]} ml-auto`}>
                    {card.difficulty}
                  </span>
                )}
              </div>

              <h3 className="text-sm font-medium text-soft-white/90 leading-relaxed line-clamp-3">
                {card.type === 'quiz' ? card.question : card.front}
              </h3>

              <div className="mt-3 flex items-center gap-1 text-xs text-muted">
                <span className="inline-block w-4 h-[1px] bg-slate-600 group-hover:bg-slate-500 transition-colors" />
                <span>Card {index + 1} of {cards.length}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
