import { motion } from 'framer-motion';
import { BookOpen, Brain, Sparkles, ArrowRight } from 'lucide-react';

export default function WelcomeScreen({ onStart, totalCards, totalChapters }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-2xl text-center"
      >
        {/* Animated brain icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-glow-blue/20 to-glow-purple/20 border border-blue-500/20 mb-8 glow-blue"
        >
          <Brain className="text-glow-blue" size={48} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl sm:text-5xl font-extrabold mb-4"
        >
          <span className="text-gradient-blue">LLM Explorer</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg text-muted mb-2"
        >
          An Interactive Guide to Large Language Models
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-muted/70 mb-8"
        >
          Based on the{' '}
          <a
            href="https://huggingface.co/learn/llm-course/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-glow-blue hover:text-blue-300 underline underline-offset-2"
          >
            HuggingFace LLM Course
          </a>
          {' '}— adapted for scientists and curious minds
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex items-center justify-center gap-6 mb-10"
        >
          <div className="flex items-center gap-2 text-sm text-muted">
            <BookOpen size={16} className="text-glow-blue" />
            <span>{totalChapters} chapters</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-slate-600" />
          <div className="flex items-center gap-2 text-sm text-muted">
            <Sparkles size={16} className="text-glow-purple" />
            <span>{totalCards} cards</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-slate-600" />
          <div className="flex items-center gap-2 text-sm text-muted">
            <Brain size={16} className="text-glow-emerald" />
            <span>Biology analogies</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-4"
        >
          <button
            onClick={onStart}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-glow-blue to-glow-purple text-white font-semibold text-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:scale-105 transition-all duration-200"
          >
            Start Learning
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-xs text-muted/50 mt-4">
            Use arrow keys or swipe to navigate cards. Click cards to flip.
          </p>
        </motion.div>

        {/* Decorative gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-glow-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-glow-purple/5 rounded-full blur-3xl pointer-events-none" />
      </motion.div>
    </div>
  );
}
