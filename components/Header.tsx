
import React from 'react';

interface HeaderProps {
  onNavClick: (view: 'home' | 'categories' | 'read' | 'suggestions') => void;
  currentView: string;
  onSearch: (query: string) => void;
  onIconClick: (type: 'profile') => void;
  labels: {
    home: string;
    categories: string;
    suggestions: string;
    read: string;
    searchPlaceholder: string;
  };
}

const Header: React.FC<HeaderProps> = ({ onNavClick, currentView, onSearch, onIconClick, labels }) => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-slate-900/90 backdrop-blur-md px-4 md:px-10 py-3 shadow-sm transition-colors duration-300">
      <div className="flex items-center gap-8">
        <div 
          className="flex items-center gap-2 text-white cursor-pointer group"
          onClick={() => onNavClick('home')}
        >
          {/* Brand Logo - Stylized Blue Portal/Swirl SVG matching provided image style */}
          <div className="size-10 flex items-center justify-center relative">
            <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_20s_linear_infinite]">
              <defs>
                <radialGradient id="portalGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="60%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#1e3a8a" />
                </radialGradient>
                <filter id="portalGlow">
                   <feGaussianBlur stdDeviation="2" result="blur" />
                   <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              <circle cx="50" cy="50" r="45" fill="url(#portalGradient)" filter="url(#portalGlow)" />
              <path 
                d="M50 10 A40 40 0 0 1 90 50 A40 40 0 0 1 50 90 A40 40 0 0 1 10 50 A40 40 0 0 1 50 10" 
                fill="none" 
                stroke="#bfdbfe" 
                strokeWidth="2" 
                strokeDasharray="5,10,15"
                className="opacity-60"
              />
              <path 
                d="M50 20 A30 30 0 0 0 20 50 A30 30 0 0 0 50 80 A30 30 0 0 0 80 50 A30 30 0 0 0 50 20" 
                fill="none" 
                stroke="#93c5fd" 
                strokeWidth="3" 
                strokeDasharray="10,5"
                className="opacity-80"
              />
              <circle cx="50" cy="50" r="5" fill="#eff6ff" />
            </svg>
            {/* Inner texture bits */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="size-6 border-2 border-dotted border-white/20 rounded-full animate-reverse-spin"></div>
            </div>
          </div>
          <h2 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">ProjeKeşfet</h2>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => onNavClick('home')}
            className={`text-sm font-medium transition-colors ${currentView === 'home' ? 'text-primary' : 'text-slate-400 hover:text-primary'}`}
          >
            {labels.home}
          </button>
          <button 
            onClick={() => onNavClick('categories')}
            className={`text-sm font-medium transition-colors ${currentView === 'categories' ? 'text-primary' : 'text-slate-400 hover:text-primary'}`}
          >
            {labels.categories}
          </button>
          <button 
            onClick={() => onNavClick('suggestions')}
            className={`text-sm font-medium transition-colors ${currentView === 'suggestions' ? 'text-primary' : 'text-slate-400 hover:text-primary'}`}
          >
            {labels.suggestions}
          </button>
          <button 
            onClick={() => onNavClick('read')}
            className={`text-sm font-medium transition-colors ${currentView === 'read' ? 'text-primary' : 'text-slate-400 hover:text-primary'}`}
          >
            {labels.read}
          </button>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center bg-slate-800 rounded-lg border border-slate-700 px-3 py-1.5 w-64 transition-colors">
          <span className="material-symbols-outlined text-slate-500 text-lg">search</span>
          <input 
            type="text" 
            placeholder={labels.searchPlaceholder} 
            onChange={(e) => onSearch(e.target.value)}
            className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-500 text-white ml-2"
          />
        </div>
        
        <button 
          onClick={() => onIconClick('profile')}
          className="size-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-slate-700 hover:border-primary transition-all shadow-lg text-white"
        >
          <svg className="size-6 animate-[spin_10s_linear_infinite]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
