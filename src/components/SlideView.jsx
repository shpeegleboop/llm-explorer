import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Maximize2, Minimize2 } from 'lucide-react';
import FlashCard from './FlashCard';

export default function SlideView({ cards, chapter, initialIndex = 0, onClose, onCardView }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const goTo = useCallback((index, dir) => {
    if (index >= 0 && index < cards.length) {
      setDirection(dir);
      setCurrentIndex(index);
      onCardView?.(cards[index].id);
    }
  }, [cards, onCardView]);

  const goNext = useCallback(() => goTo(currentIndex + 1, 1), [currentIndex, goTo]);
  const goPrev = useCallback(() => goTo(currentIndex - 1, -1), [currentIndex, goTo]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose?.();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, onClose, isFullscreen]);

  useEffect(() => {
    onCardView?.(cards[currentIndex]?.id);
  }, []);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <div className={`fixed inset-0 z-50 flex flex-col ${isFullscreen ? '' : ''}`}>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-midnight/95 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 glass-strong">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-muted uppercase tracking-wider">
              {String(chapter.id).padStart(2, '0')}
            </span>
            <h2 className="text-sm sm:text-base font-semibold text-soft-white">{chapter.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted">
              {currentIndex + 1} / {cards.length}
            </span>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 rounded-lg text-muted hover:text-soft-white hover:bg-slate-700/50 transition-colors"
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-muted hover:text-soft-white hover:bg-slate-700/50 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-0.5 bg-slate-700/50">
          <motion.div
            className="h-full bg-gradient-to-r from-glow-blue to-glow-purple"
            animate={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Card area */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-12 lg:px-24 py-6 overflow-y-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="w-full"
            >
              <FlashCard card={cards[currentIndex]} chapterColor={chapter.color} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 glass-strong">
          <button
            onClick={goPrev}
            disabled={currentIndex === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              currentIndex === 0
                ? 'text-slate-600 cursor-not-allowed'
                : 'text-muted hover:text-soft-white hover:bg-slate-700/50'
            }`}
          >
            <ChevronLeft size={16} />
            <span className="hidden sm:inline">Previous</span>
          </button>

          {/* Dot navigation */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-[60vw] px-2">
            {cards.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx, idx > currentIndex ? 1 : -1)}
                className={`flex-shrink-0 rounded-full transition-all duration-200 ${
                  idx === currentIndex
                    ? 'w-6 h-2 bg-glow-blue'
                    : 'w-2 h-2 bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            disabled={currentIndex === cards.length - 1}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              currentIndex === cards.length - 1
                ? 'text-slate-600 cursor-not-allowed'
                : 'text-muted hover:text-soft-white hover:bg-slate-700/50'
            }`}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
