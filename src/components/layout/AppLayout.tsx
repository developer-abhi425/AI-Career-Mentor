import { LucideIcon, User, Target, Map, ClipboardCheck, Layout, GraduationCap, FileText, Newspaper, ListChecks, Briefcase, Sparkles } from "lucide-react";
import { Step } from "../../types";
import { motion, AnimatePresence } from "motion/react";

interface AppLayoutProps {
  children: React.ReactNode;
  currentStep: Step;
  onStepChange: (step: Step) => void;
}

const STEPS: { id: Step; label: string; icon: LucideIcon }[] = [
  { id: 'onboarding', label: 'Registration', icon: User },
  { id: 'domain_selection', label: 'Domain', icon: Target },
  { id: 'roadmap_initial', label: 'Requirements', icon: ListChecks },
  { id: 'assessment_short', label: 'Assessment', icon: ClipboardCheck },
  { id: 'roadmap_final', label: 'Path to Success', icon: Layout },
  { id: 'assessment_major', label: 'Major Quiz', icon: GraduationCap },
  { id: 'results', label: 'Insights', icon: Newspaper },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'job_feed', label: 'Job Feed', icon: Briefcase },
];

export function AppLayout({ children, currentStep, onStepChange }: AppLayoutProps) {
  const currentStepIndex = STEPS.findIndex(s => s.id === currentStep);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-8">
          <button 
            onClick={() => onStepChange('landing')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
              <Sparkles size={24} />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-black tracking-tight text-slate-900 uppercase leading-none">CareerPath AI</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mentor & Resume Generator</p>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-6 border-l border-slate-100 pl-8 ml-2">
            <button 
              onClick={() => onStepChange('landing')}
              className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${currentStep === 'landing' ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'}`}
            >
              Home
            </button>
            <button 
              onClick={() => onStepChange('blogs')}
              className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${currentStep === 'blogs' ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'}`}
            >
              Blogs
            </button>
            <a href="#" className="text-[10px] font-bold text-slate-500 hover:text-indigo-600 uppercase tracking-widest transition-colors">About</a>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button 
            className="px-5 py-2 bg-slate-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-md shadow-slate-100"
            onClick={() => onStepChange('onboarding')}
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Sidebar Stepper */}
      <aside className="fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-slate-200 p-6 hidden lg:block overflow-y-auto">
        <nav className="space-y-1">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = step.id === currentStep;
            const isCompleted = STEPS.findIndex(s => s.id === currentStep) > idx;

            return (
              <div
                key={step.id}
                className={`relative flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                  isActive ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-500'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                  isActive ? 'border-indigo-200 bg-white' : 'border-slate-100'
                }`}>
                  <Icon size={18} className={isActive ? 'text-indigo-600' : 'text-slate-400'} />
                </div>
                <span className="text-sm">{step.label}</span>
                {isCompleted && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-500" />
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 pt-16 min-h-screen relative overflow-x-hidden">
        <div className="max-w-5xl mx-auto p-6 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Nav Overlay */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 flex justify-around items-center z-50">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isEnabled = idx <= currentStepIndex;
          return (
            <button
              key={step.id}
              disabled={!isEnabled}
              onClick={() => onStepChange(step.id)}
              className={`p-2 rounded-lg transition-all ${
                step.id === currentStep 
                  ? 'text-indigo-600 bg-indigo-50 shadow-sm' 
                  : isEnabled ? 'text-slate-500 hover:bg-slate-50' : 'text-slate-200 cursor-not-allowed'
              }`}
            >
              <Icon size={20} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
