import { useState, useEffect } from 'react';
import { generateJobRequirements } from '../../services/geminiService';
import { JobRequirements } from '../../types';
import { motion } from 'motion/react';
import { CheckCircle2, ChevronRight, Loader2, Sparkles, ArrowLeft, Target, Wallet, ListChecks, Plus } from 'lucide-react';

interface Props {
  role: string;
  onComplete: (selectedSkills: string[], type: 'short' | 'skills_mastery') => void;
  onBack?: () => void;
}

const COMMON_SUGGESTIONS = [
  'JavaScript', 'Python', 'React', 'Node.js', 'TypeScript', 
  'Next.js', 'SQL', 'MongoDB', 'Docker', 'AWS', 'Tailwind CSS',
  'Java', 'HTML5', 'CSS3', 'Git'
];

const TEACHING_SUGGESTIONS = [
  'Pedagogy', 'Curriculum Design', 'Student Engagement', 
  'Assessment Methods', 'Classroom Management', 'Educational Tech',
  'Public Speaking', 'Lesson Planning', 'Research Methodology'
];

export function RequirementsView({ role, onComplete, onBack }: Props) {
  const isTeaching = role.toLowerCase().includes('teacher') || role.toLowerCase().includes('professor');
  const suggestions = isTeaching ? TEACHING_SUGGESTIONS : COMMON_SUGGESTIONS;
  
  const [requirements, setRequirements] = useState<JobRequirements | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [manualSkill, setManualSkill] = useState('');

  const initRequirements = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateJobRequirements(role);
      setRequirements(data);
    } catch (err: any) {
      console.error("Failed to generate/load requirements", err);
      const errorMsg = err?.message || JSON.stringify(err);
      if (errorMsg.includes('429') || errorMsg.includes('RESOURCE_EXHAUSTED') || errorMsg.includes('quota')) {
        setError("API Quota exceeded. Please wait 1 minute and click Retry.");
      } else {
        setError("AI Analysis failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const addManualSkill = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (manualSkill.trim() && !selectedSkills.includes(manualSkill.trim())) {
      setSelectedSkills(prev => [...prev, manualSkill.trim()]);
      setManualSkill('');
    }
  };

  useEffect(() => {
    initRequirements();
  }, [role]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
        <div className="text-center">
          <h3 className="text-xl font-bold text-slate-900">Analyzing Market Requirements...</h3>
          <p className="text-slate-500">Mapping essential skills and expectations for modern {role} roles.</p>
        </div>
      </div>
    );
  }

  if (error || (!loading && !requirements)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto">
             <div className="text-2xl font-bold">!</div>
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Analysis Failed</h3>
          <p className="text-slate-500 max-w-sm">
            {error || "We couldn't analyze the requirements for this role at this moment."}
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
              onClick={() => initRequirements()}
              className="px-6 h-12 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all"
            >
              Retry AI Analysis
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
            <ArrowLeft size={18} /> Back to Domain
          </button>
        </div>
      )}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <Target size={14} /> Role Requirements
            </div>
            <Sparkles size={16} className="text-indigo-500" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">{requirements.title}</h2>
          <p className="text-slate-500 mt-2 text-lg max-w-2xl">{requirements.description}</p>
        </div>
        <div className="flex flex-col items-end gap-4 shrink-0">
          <div className="px-6 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm flex items-center gap-3">
             <Wallet className="text-emerald-500" size={20} />
             <div>
               <p className="text-xs font-bold text-slate-400 uppercase">Est. Salary</p>
               <p className="text-lg font-bold text-slate-900">{requirements.expectedSalary}</p>
             </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => onComplete(selectedSkills, selectedSkills.length > 0 ? 'skills_mastery' : 'short')}
              className={`px-8 h-14 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl whitespace-nowrap ${
                selectedSkills.length > 0 
                  ? 'bg-slate-900 text-white hover:bg-slate-800' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100'
              }`}
            >
              {selectedSkills.length > 0 
                ? `Focus on Selected (${selectedSkills.length})` 
                : 'Proceed to Assessment'}
              {selectedSkills.length > 0 
                ? <Sparkles size={18} className="text-indigo-400" />
                : <ChevronRight size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Skills You Already Have Section */}
      <section className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-xl font-bold text-slate-900">Skills You Already Have</h3>
        
        <form onSubmit={addManualSkill} className="flex gap-2">
          <div className="relative flex-1">
            <input 
              type="text"
              value={manualSkill}
              onChange={(e) => setManualSkill(e.target.value)}
              placeholder="Add a skill..."
              className="w-full h-14 px-6 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none text-slate-700"
            />
          </div>
          <button 
            type="submit"
            className="w-14 h-14 flex items-center justify-center bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-colors shadow-lg"
          >
            <Plus size={24} />
          </button>
        </form>

        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {suggestions.map((skill) => (
            <button
              key={skill}
              onClick={() => toggleSkill(skill)}
              className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                selectedSkills.includes(skill) 
                  ? 'text-indigo-600' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              + {skill}
            </button>
          ))}
        </div>

        {selectedSkills.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Selected Expertise</p>
            <div className="flex flex-wrap gap-2">
              {selectedSkills.map(skill => (
                <span 
                  key={skill} 
                  className="px-4 py-1.5 bg-indigo-600 text-white rounded-full text-xs font-bold flex items-center gap-2 shadow-md shadow-indigo-100"
                >
                  {skill}
                  <button onClick={() => toggleSkill(skill)} className="hover:text-indigo-200">
                    <Plus size={14} className="rotate-45" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {requirements.categories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm transition-all group"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-indigo-600">
                <ListChecks size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{category.categoryName}</h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {category.items.map((item, iidx) => {
                const isSelected = selectedSkills.includes(item);
                return (
                  <button
                    key={iidx}
                    onClick={() => toggleSkill(item)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border-2 ${
                      isSelected 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                        : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-200'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
