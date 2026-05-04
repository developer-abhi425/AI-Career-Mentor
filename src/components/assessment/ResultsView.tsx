import { AssessmentResult } from '../../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, AlertCircle, FileText, Redo2, ArrowLeft } from 'lucide-react';

interface Props {
  result: AssessmentResult;
  onNext: () => void;
  onBack?: () => void;
}

export function ResultsView({ result, onNext, onBack }: Props) {
  const data = [
    { name: 'Correct', value: result.score },
    { name: 'Incorrect', value: 100 - result.score },
  ];

  const canProceed = result.score >= 70;

  return (
    <div className="space-y-8">
      {onBack && (
        <div className="flex justify-start">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-all font-medium shadow-sm active:scale-95 mx-auto"
          >
            <ArrowLeft size={18} /> Back to Assessment
          </button>
        </div>
      )}
      <header className="text-center">
        <h2 className="text-4xl font-black text-slate-900">Scorecard & Insights</h2>
        <p className="text-slate-500 mt-2">Deep dive into your technical proficiency and recommended actions.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Card */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-xl flex flex-col items-center">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Overall Score</h3>
          <div className="w-full aspect-square max-w-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  <Cell fill="#4F46E5" />
                  <Cell fill="#F1F5F9" />
                  <Label
                    value={`${Math.round(result.score)}%`}
                    position="center"
                    style={{ fontSize: '32px', fontWeight: '900', fill: '#0F172A' }}
                  />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className={`mt-6 px-6 py-2 rounded-full font-bold text-sm ${
             canProceed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
          }`}>
            {canProceed ? 'Benchmark Cleared' : 'Optimization Required'}
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-xl space-y-6">
              <h3 className="flex items-center gap-2 font-bold text-emerald-600">
                <ShieldCheck size={20} /> Your Strengths
              </h3>
              <ul className="space-y-3">
                {result.strengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <span className="text-sm font-medium">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-xl space-y-6">
              <h3 className="flex items-center gap-2 font-bold text-amber-500">
                <AlertCircle size={20} /> Key Weaknesses
              </h3>
              <ul className="space-y-3">
                {result.weaknesses.map((w, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                    <span className="text-sm font-medium">{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-xl space-y-6">
            <h3 className="flex items-center gap-2 font-bold text-indigo-600">
              <Sparkles size={20} /> What You Should Improve
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(result.improvementAreas || []).map((area, idx) => (
                <div key={idx} className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center gap-3">
                  <div className="text-indigo-600 bg-white p-2 rounded-xl shadow-sm italic font-black text-xs">
                    {idx + 1}
                  </div>
                  <span className="text-sm font-bold text-indigo-900">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`p-10 rounded-[40px] border flex flex-col md:flex-row items-center gap-12 ${
        canProceed ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-slate-100 text-slate-900 border-slate-200'
      }`}>
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
               {canProceed ? <FileText size={24} /> : <Redo2 size={24} />}
             </div>
             <h3 className="text-2xl font-bold uppercase tracking-tight">
               {canProceed ? 'Next Stage: Resume Generation' : 'Recommended: Skill Refinement'}
             </h3>
          </div>
          <p className={canProceed ? 'text-indigo-100' : 'text-slate-500'}>
            {canProceed 
              ? "Congratulations! Your score qualifies you for our premium ATS-friendly resume generation. Let's showcase your expertise." 
              : "You're close! We recommend returning to the roadmap modules for 'Major Assessment' preparation to hit the 70% threshold."}
          </p>
        </div>
        
        <button
          onClick={onNext}
          className={`px-10 h-16 rounded-2xl font-black flex items-center gap-2 transition-all shadow-xl group ${
            canProceed ? 'bg-white text-indigo-600 hover:scale-105' : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          {canProceed ? (
            <><Sparkles size={20} /> Generate ATS Resume <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
          ) : (
            <><Redo2 size={20} /> Review Roadmap <ArrowRight size={20} /></>
          )}
        </button>
      </div>
    </div>
  );
}
