import { Brain, Menu, X, Home } from 'lucide-react';
import ProgressRing from './ProgressRing';

export default function Header({ totalProgress, onToggleSidebar, sidebarOpen, onHome }) {
  return (
    <header className="sticky top-0 z-40 glass-strong">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-muted hover:text-soft-white hover:bg-slate-700/50 transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <button
            onClick={onHome}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Brain className="text-glow-blue" size={24} />
            <h1 className="text-lg font-bold text-gradient-blue hidden sm:block">LLM Explorer</h1>
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <ProgressRing progress={totalProgress} size={40} strokeWidth={3} />
            <div className="hidden sm:block">
              <p className="text-xs text-muted">Overall Progress</p>
              <p className="text-sm font-semibold text-soft-white">{Math.round(totalProgress)}% Complete</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
