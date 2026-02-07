import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';

const difficultyColors = {
  beginner: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  intermediate: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  advanced: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
};

const difficultyLabels = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const typeColors = {
  concept: 'from-blue-500/10 to-purple-500/10',
  analogy: 'from-emerald-500/10 to-cyan-500/10',
  quiz: 'from-amber-500/10 to-rose-500/10',
};

const typeBorders = {
  concept: 'border-blue-500/20',
  analogy: 'border-emerald-500/20',
  quiz: 'border-amber-500/20',
};

const typeLabels = {
  concept: 'Concept',
  analogy: 'Analogy',
  quiz: 'Quiz',
};

const typeIcons = {
  concept: '📖',
  analogy: '🔬',
  quiz: '❓',
};

export default function FlashCard({ card, chapterColor }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleFlip = () => {
    if (card.type !== 'quiz') {
      setIsFlipped(!isFlipped);
      setShowDetail(false);
    }
  };

  const handleQuizAnswer = (index) => {
    if (selectedOption === null) {
      setSelectedOption(index);
    }
  };

  const resetCard = () => {
    setIsFlipped(false);
    setShowDetail(false);
    setSelectedOption(null);
  };

  if (card.type === 'quiz') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="w-full max-w-4xl mx-auto"
      >
        <div className={`rounded-2xl border ${typeBorders.quiz} bg-gradient-to-br ${typeColors.quiz} p-8 sm:p-12`}>
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xl">{typeIcons.quiz}</span>
            <span className="text-sm font-medium uppercase tracking-wider text-amber-400">Quiz</span>
          </div>

          <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-soft-white mb-8 leading-relaxed">
            {card.question}
          </h3>

          <div className="space-y-4">
            {card.options.map((option, index) => {
              let optionStyle = 'border-slate-600/50 hover:border-slate-500 bg-deep/50 hover:bg-deep/80';
              if (selectedOption !== null) {
                if (index === card.correct) {
                  optionStyle = 'border-emerald-500/50 bg-emerald-500/10 ring-1 ring-emerald-500/30';
                } else if (index === selectedOption && index !== card.correct) {
                  optionStyle = 'border-rose-500/50 bg-rose-500/10 ring-1 ring-rose-500/30';
                } else {
                  optionStyle = 'border-slate-700/50 bg-deep/30 opacity-50';
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleQuizAnswer(index)}
                  disabled={selectedOption !== null}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-200 ${optionStyle}`}
                >
                  <div className="flex items-start gap-4">
                    <span className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center text-base font-medium ${
                      selectedOption !== null && index === card.correct
                        ? 'border-emerald-500 text-emerald-400 bg-emerald-500/20'
                        : selectedOption === index && index !== card.correct
                        ? 'border-rose-500 text-rose-400 bg-rose-500/20'
                        : 'border-slate-500 text-muted'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-soft-white/90 text-base sm:text-lg leading-relaxed">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {selectedOption !== null && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className={`mt-8 p-6 rounded-xl border ${
                  selectedOption === card.correct
                    ? 'border-emerald-500/30 bg-emerald-500/5'
                    : 'border-amber-500/30 bg-amber-500/5'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">
                      {selectedOption === card.correct ? '✅' : '💡'}
                    </span>
                    <span className={`text-base font-semibold ${
                      selectedOption === card.correct ? 'text-emerald-400' : 'text-amber-400'
                    }`}>
                      {selectedOption === card.correct ? 'Correct!' : 'Not quite — here\'s why:'}
                    </span>
                  </div>
                  <p className="text-muted text-base leading-relaxed">{card.explanation}</p>
                </div>
                <button
                  onClick={resetCard}
                  className="mt-4 flex items-center gap-2 text-sm text-muted hover:text-soft-white transition-colors"
                >
                  <RotateCcw size={14} />
                  Try again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div
        onClick={handleFlip}
        className="cursor-pointer"
        style={{ perspective: '1200px' }}
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative"
        >
          {/* Front */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className={`rounded-2xl border ${typeBorders[card.type]} bg-gradient-to-br ${typeColors[card.type]} p-8 sm:p-12 min-h-[380px] flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{typeIcons[card.type]}</span>
                  <span className="text-sm font-medium uppercase tracking-wider text-muted">
                    {typeLabels[card.type]}
                  </span>
                </div>
                {card.difficulty && (
                  <span className={`text-sm px-3 py-1.5 rounded-full border ${difficultyColors[card.difficulty]}`}>
                    {difficultyLabels[card.difficulty]}
                  </span>
                )}
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-soft-white leading-relaxed">
                {card.front}
              </h3>
            </div>
            <div className="flex items-center gap-2 mt-8 text-muted text-base">
              <RotateCcw size={16} />
              <span>Click to reveal answer</span>
            </div>
          </div>

          {/* Back */}
          <div
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            className={`rounded-2xl border ${typeBorders[card.type]} bg-gradient-to-br ${typeColors[card.type]} p-8 sm:p-12 min-h-[380px] absolute inset-0 flex flex-col overflow-y-auto`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="text-xl">{typeIcons[card.type]}</span>
                <span className="text-sm font-medium uppercase tracking-wider text-muted">
                  {typeLabels[card.type]} — Answer
                </span>
              </div>
              {card.difficulty && (
                <span className={`text-sm px-3 py-1.5 rounded-full border ${difficultyColors[card.difficulty]}`}>
                  {difficultyLabels[card.difficulty]}
                </span>
              )}
            </div>

            <div className="flex-1">
              <p className="text-soft-white/90 leading-relaxed text-base sm:text-lg lg:text-xl whitespace-pre-line">
                {card.back}
              </p>

              {card.detail && (
                <div className="mt-6">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDetail(!showDetail);
                    }}
                    className="flex items-center gap-2 text-base text-glow-blue hover:text-blue-300 transition-colors"
                  >
                    <Lightbulb size={16} />
                    <span>{showDetail ? 'Hide' : 'Show'} deeper explanation</span>
                    {showDetail ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>

                  <AnimatePresence>
                    {showDetail && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 p-6 rounded-xl bg-deep/50 border border-slate-600/30">
                          <p className="text-muted text-base lg:text-lg leading-relaxed whitespace-pre-line">
                            {card.detail}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 mt-6 text-muted text-base pt-3 border-t border-slate-600/20">
              <RotateCcw size={16} />
              <span>Click to flip back</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
