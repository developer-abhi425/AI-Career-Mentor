import { Sparkles } from 'lucide-react';
import { Step } from '../../types';

interface Props {
  currentStep: Step;
  onNavigate: (step: Step) => void;
  onStart: () => void;
}

export function Navbar({ currentStep, onNavigate, onStart }: Props) {
  const isPublic = ['landing', 'blogs', 'about'].includes(currentStep);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <Sparkles size={20} />
          </div>
          <div className="text-left">
            <span className="font-black text-2xl text-slate-900 tracking-tighter uppercase block leading-none">CareerPath AI</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mentor & Resume</span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => onNavigate('landing')}
            className={`text-sm font-bold uppercase tracking-widest transition-colors ${currentStep === 'landing' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('blogs')}
            className={`text-sm font-bold uppercase tracking-widest transition-colors ${currentStep === 'blogs' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
          >
            Blogs
          </button>
          <button 
            onClick={() => onNavigate('about')}
            className={`text-sm font-bold uppercase tracking-widest transition-colors ${currentStep === 'about' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
          >
            About
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={onStart}
            className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-indigo-600 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
