import { useState, useEffect } from 'react';
import { generateAssessment, analyzePerformance } from '../../services/geminiService';
import { Question, AssessmentResult } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, ArrowRight, ArrowLeft, CheckCircle2, Timer, Sparkles, X } from 'lucide-react';

interface Props {
  role: string;
  type: 'short' | 'major' | 'skills_mastery';
  skills?: string[];
  onComplete: (result: AssessmentResult) => void;
  onBack?: () => void;
}

export function AssessmentView({ role, type, skills = [], onComplete, onBack }: Props) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initQuiz = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateAssessment(role, type, skills);
      if (!data || !Array.isArray(data) || data.length === 0) {
        throw new Error("Received invalid assessment data");
      }
      setQuestions(data);
      setAnswers(new Array(data.length).fill(''));
    } catch (err: any) {
      console.error("Quiz load failed", err);
      const errorMsg = err?.message || JSON.stringify(err);
      if (errorMsg.includes('429') || errorMsg.includes('RESOURCE_EXHAUSTED')) {
        setError("API Quota exceeded. Please wait 1 minute and click Retry.");
      } else {
        setError("Failed to generate assessment. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    initQuiz();
  }, [role, type, JSON.stringify(skills)]);

  const handleAnswer = (val: string) => {
    const newAnswers = [...answers];
    newAnswers[currentIdx] = val;
    setAnswers(newAnswers);
  };

  const handleFinish = async () => {
    setSubmitting(true);
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx]?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) {
        correctCount++;
      }
    });

    try {
      const insight = await analyzePerformance(correctCount, questions, answers);
      onComplete({
        score: (correctCount / questions.length) * 100,
        ...insight
      });
    } catch (err) {
      console.error("AI Analysis failed:", err);
      // Fallback for when AI fails but we have the score
      onComplete({
        score: (correctCount / questions.length) * 100,
        strengths: ["Completed assessment", "Foundational knowledge"],
        weaknesses: ["AI Analysis unavailable at this time"],
        improvementAreas: ["Continue focusing on the roadmap modules"],
        action: (correctCount / questions.length) >= 0.7 ? 'resume' : 'review'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Timer size={24} className="text-indigo-400" />
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold text-slate-900">Preparing Assessment</h3>
          <p className="text-slate-500 max-w-sm mt-2">
            Generating questions focused on {skills.length > 0 ? skills.join(', ') : role}.
          </p>
        </div>
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto">
            <X size={32} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Failed to Load Quiz</h3>
          <p className="text-slate-500 max-w-sm">
            {error || "An unexpected error occurred while preparing your assessment."}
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
              onClick={() => initQuiz()}
              className="px-6 h-12 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all"
            >
              Retry Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  if (submitting) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles size={24} className="text-indigo-400 animate-pulse" />
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold text-slate-900">Calculating Career Insights</h3>
          <p className="text-slate-500 max-w-sm mt-2">Mapping your strengths and weaknesses to industry standards...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-12">
      {onBack && (
        <div className="flex justify-start">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-all font-medium shadow-sm active:scale-95"
          >
            <ArrowLeft size={18} /> Back to Roadmap
          </button>
        </div>
      )}
      <header className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest">
              {type === 'skills_mastery' ? 'Skill Mastery' : type + ' Assessment'}
            </span>
            {skills.length > 0 && (
              <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                Focused Quiz
              </span>
            )}
          </div>
          <h3 className="text-2xl font-bold text-slate-900">{role} Evaluation</h3>
        </div>
        <div className="text-right">
          <div className="text-3xl font-black text-slate-900">{currentIdx + 1}<span className="text-slate-300"> / {questions.length}</span></div>
          <p className="text-xs font-bold text-slate-400 uppercase">Question</p>
        </div>
      </header>

      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-indigo-600"
        />
      </div>

      <div className="space-y-8 bg-white p-10 rounded-[40px] border border-slate-200 shadow-xl shadow-indigo-50/50">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <p className="text-2xl font-bold text-slate-800 leading-tight">{q.question}</p>
            
            <div className="grid grid-cols-1 gap-3">
              {q.options.map((opt, oidx) => {
                const isSelected = answers[currentIdx] === opt;
                return (
                  <button
                    key={oidx}
                    onClick={() => handleAnswer(opt)}
                    className={`flex items-center gap-4 p-6 rounded-2xl border-2 text-left transition-all ${
                      isSelected ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-4 ring-indigo-50' : 'border-slate-100 hover:border-indigo-200'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                    }`}>
                      {isSelected && <CheckCircle2 size={14} className="text-white" />}
                    </div>
                    <span className={`font-semibold ${isSelected ? 'text-indigo-900' : 'text-slate-600'}`}>{opt}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between">
        <button
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx(prev => prev - 1)}
          className="flex items-center gap-2 font-bold text-slate-400 hover:text-slate-600 disabled:opacity-0 transition-all"
        >
          <ArrowLeft size={20} /> Previous
        </button>

        {currentIdx < questions.length - 1 ? (
          <button
            disabled={!answers[currentIdx]}
            onClick={() => setCurrentIdx(prev => prev + 1)}
            className="px-10 h-14 bg-indigo-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg shadow-indigo-200"
          >
            Next Question <ArrowRight size={20} />
          </button>
        ) : (
          <button
            disabled={!answers[currentIdx] || submitting}
            onClick={handleFinish}
            className="px-10 h-14 bg-emerald-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-emerald-700 disabled:opacity-50 transition-all shadow-lg shadow-emerald-200"
          >
            {submitting ? <Loader2 size={20} className="animate-spin" /> : <><CheckCircle2 size={20} /> Complete Assessment</>}
          </button>
        )}
      </div>
    </div>
  );
}
