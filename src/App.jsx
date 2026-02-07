import { useState, useEffect, useMemo, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import chapters from './data/chapters';
import Header from './components/Header';
import ChapterNav from './components/ChapterNav';
import CardGrid from './components/CardGrid';
import SlideView from './components/SlideView';
import WelcomeScreen from './components/WelcomeScreen';

const STORAGE_KEY = 'llm-explorer-progress';

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { viewedCards: [] };
  } catch {
    return { viewedCards: [] };
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {}
}

export default function App() {
  const [hasStarted, setHasStarted] = useState(() => {
    const saved = loadProgress();
    return saved.viewedCards.length > 0;
  });
  const [activeChapter, setActiveChapter] = useState(1);
  const [slideView, setSlideView] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewedCards, setViewedCards] = useState(() => {
    const saved = loadProgress();
    return new Set(saved.viewedCards);
  });

  useEffect(() => {
    saveProgress({ viewedCards: Array.from(viewedCards) });
  }, [viewedCards]);

  const markCardViewed = useCallback((cardId) => {
    setViewedCards((prev) => {
      const next = new Set(prev);
      next.add(cardId);
      return next;
    });
  }, []);

  const currentChapter = chapters.find((c) => c.id === activeChapter);
  const totalCards = chapters.reduce((sum, ch) => sum + ch.cards.length, 0);

  const chapterProgress = useMemo(() => {
    const progress = {};
    chapters.forEach((ch) => {
      const viewed = ch.cards.filter((c) => viewedCards.has(c.id)).length;
      progress[ch.id] = { viewed, total: ch.cards.length };
    });
    return progress;
  }, [viewedCards]);

  const totalProgress = useMemo(() => {
    const viewed = chapters.reduce(
      (sum, ch) => sum + ch.cards.filter((c) => viewedCards.has(c.id)).length,
      0
    );
    return (viewed / totalCards) * 100;
  }, [viewedCards, totalCards]);

  const handleSelectChapter = (id) => {
    setActiveChapter(id);
    setSidebarOpen(false);
  };

  const handleCardClick = (index, slideshow = false) => {
    setSlideView({ chapterId: activeChapter, cardIndex: slideshow ? 0 : index });
  };

  const handleCloseSlide = () => {
    setSlideView(null);
  };

  if (!hasStarted) {
    return (
      <WelcomeScreen
        onStart={() => setHasStarted(true)}
        totalCards={totalCards}
        totalChapters={chapters.length}
      />
    );
  }

  return (
    <div className="min-h-screen bg-midnight">
      <Header
        totalProgress={totalProgress}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
        onHome={() => setHasStarted(false)}
      />

      <div className="flex">
        {/* Sidebar overlay for mobile */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/50 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-[57px] left-0 z-30 h-[calc(100vh-57px)] w-72 glass-strong overflow-y-auto p-4 transition-transform duration-300 lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Chapters</h2>
          </div>
          <ChapterNav
            chapters={chapters}
            activeChapter={activeChapter}
            onSelect={handleSelectChapter}
            progress={chapterProgress}
          />
          <div className="mt-6 p-4 rounded-xl bg-deep/50 border border-slate-600/20">
            <p className="text-xs text-muted leading-relaxed">
              Based on the{' '}
              <a
                href="https://huggingface.co/learn/llm-course/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-glow-blue hover:text-blue-300 underline underline-offset-2"
              >
                HuggingFace LLM Course
              </a>
            </p>
            <p className="text-xs text-muted/60 mt-2">
              Cards: {viewedCards.size}/{totalCards} viewed
            </p>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-h-[calc(100vh-57px)] px-4 sm:px-6 lg:px-8 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {currentChapter && (
                <CardGrid
                  cards={currentChapter.cards}
                  chapter={currentChapter}
                  onCardClick={handleCardClick}
                  viewedCards={viewedCards}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Slideshow overlay */}
      <AnimatePresence>
        {slideView && (
          <SlideView
            cards={chapters.find((c) => c.id === slideView.chapterId)?.cards || []}
            chapter={chapters.find((c) => c.id === slideView.chapterId)}
            initialIndex={slideView.cardIndex}
            onClose={handleCloseSlide}
            onCardView={markCardViewed}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
