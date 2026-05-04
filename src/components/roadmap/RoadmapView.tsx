import { useState, useEffect } from 'react';
import { generateRoadmap } from '../../services/geminiService';
import { Roadmap, AssessmentResult } from '../../types';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, BookOpen, ChevronRight, Loader2, Sparkles, ArrowLeft } from 'lucide-react';

interface Props {
  role: string;
  skills: string[];
  assessmentResult?: AssessmentResult;
  isFinal?: boolean;
  onComplete: () => void;
  onBack?: () => void;
}

export function RoadmapView({ role, skills, assessmentResult, isFinal, onComplete, onBack }: Props) {
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const initRoadmap = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateRoadmap(role, skills, assessmentResult?.score);
      setRoadmap(data);
    } catch (err: any) {
      console.error("Failed to generate/load roadmap", err);
      const errorMsg = err?.message || JSON.stringify(err);
      if (errorMsg.includes('429') || errorMsg.includes('RESOURCE_EXHAUSTED') || errorMsg.includes('quota')) {
        setError("API Quota exceeded. Please wait 1 minute and click Retry.");
      } else {
        setError("Failed to create roadmap. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    initRoadmap();
  }, [role, JSON.stringify(skills), isFinal]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
        <div className="text-center">
          <h3 className="text-xl font-bold text-slate-900">Architecting Your Career Path...</h3>
          <p className="text-slate-500">Our AI is analyzing {role} market requirements and your skills.</p>
        </div>
      </div>
    );
  }

  if (error || (!loading && !roadmap)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto">
             <div className="text-2xl font-bold">!</div>
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Roadmap Generation Failed</h3>
          <p className="text-slate-500 max-w-sm">
            {error || "We couldn't generate your personalized roadmap at this moment."}
          </p>
          <div className="flex gap-3 justify-center">
             {onBack && (
              <button 
                onClick={onBack}
                className="px-6 h-12 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all"
              >
                Go Back
              </button>
            )}
            <button 
              onClick={() => initRoadmap()}
              className="px-6 h-12 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all"
            >
              Retry AI Generation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {onBack && (
        <div className="flex justify-start">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-all font-medium shadow-sm active:scale-95"
          >
            <ArrowLeft size={18} /> {isFinal ? 'Back to Assessment' : 'Back to Domain'}
          </button>
        </div>
      )}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              isFinal ? 'bg-indigo-600 text-white' : 'bg-amber-100 text-amber-700'
            }`}>
              {isFinal ? 'Final Personalized Roadmap' : 'Initial Learning Path'}
            </div>
            <Sparkles size={16} className="text-indigo-500" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">{roadmap.title}</h2>
          <p className="text-slate-500 mt-2 text-lg max-w-2xl">{roadmap.description}</p>
        </div>
        <button
          onClick={onComplete}
          className="px-8 h-14 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 shrink-0"
        >
          {isFinal ? 'Proceed to Major Assessment' : 'Take Initial Assessment'} <ChevronRight size={20} />
        </button>
      </header>

      <div className="space-y-6 relative ml-4 md:ml-0">
        {/* Connection Line */}
        <div className="absolute left-[19px] top-8 bottom-8 w-1 bg-gradient-to-b from-indigo-500/20 via-indigo-500 to-indigo-500/20 z-0" />
        
        {roadmap.steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-start gap-8 group relative z-10"
          >
            <div className="w-10 h-10 rounded-full bg-white border-2 border-indigo-500 flex items-center justify-center text-indigo-600 font-bold shrink-0 shadow-md group-hover:bg-indigo-500 group-hover:text-white transition-all">
              {idx + 1}
            </div>

            <div className="flex-1 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full">
                    <Clock size={16} className="text-indigo-400" /> {step.estimatedTime}
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full">
                    <BookOpen size={16} className="text-indigo-400" /> {step.topics.length} topics
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {step.topics.map((topic, tidx) => (
                  <span key={tidx} className="px-4 py-2 bg-indigo-50/50 text-indigo-700 rounded-xl text-sm font-semibold border border-indigo-100/50">
                    {topic}
                  </span>
                ))}
              </div>

              <button className="flex items-center gap-2 text-indigo-600 font-bold hover:gap-3 transition-all text-sm group/btn">
                Track Progress <span className="w-5 h-5 rounded-full border border-indigo-200 flex items-center justify-center p-0.5 group-hover/btn:bg-indigo-500 group-hover/btn:border-indigo-500 group-hover/btn:text-white"><div className="w-1.5 h-1.5 rounded-full bg-indigo-600 group-hover/btn:bg-white" /></span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center gap-8 border border-white/10 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="z-10">
          <h4 className="text-2xl font-bold flex items-center gap-3">
            <CheckCircle2 className="text-emerald-400" /> Assessment Required
          </h4>
          <p className="text-slate-400 mt-2">To lock in this roadmap and proceed, you must demonstrate your foundational knowledge in these topics.</p>
        </div>
        <button
          onClick={onComplete}
          className="z-10 ml-auto px-8 h-12 bg-white text-slate-900 rounded-xl font-bold hover:scale-105 transition-transform"
        >
          Start Assessment
        </button>
      </div>
    </div>
  );
}
