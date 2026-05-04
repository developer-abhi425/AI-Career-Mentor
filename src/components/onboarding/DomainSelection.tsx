import { useState } from 'react';
import { CareerGoal } from '../../types';
import { Monitor, Briefcase, Plus, X, Sparkles, ArrowLeft, GraduationCap, Users } from 'lucide-react';

interface Props {
  onComplete: (goal: CareerGoal) => void;
  onBack?: () => void;
}

const TECH_ROLES = [
  "Web Developer",
  "Software Developer",
  "Backend Developer",
  "Frontend Developer",
  "Full Stack Developer",
  "Data Scientist",
  "UI/UX Designer"
];

const NON_TECH_ROLES = [
  "Digital Marketing",
  "Product Manager",
  "Project Manager",
  "Business Analyst",
  "Human Resources",
  "Content Writer",
  "Sales Representative"
];

const GREATER_NOIDA_COLLEGES = [
  "NIET",
  "GL Bajaj",
  "Galgotias University",
  "Bennett University",
  "Sharda University",
  "KCC Institute",
  "IIMT Group"
];

const TEACHING_SUBJECTS = [
  "Operating System",
  "C Programming",
  "C++",
  "Java",
  "Python",
  "Data Structures",
  "Computer Networks",
  "DBMS"
];

export function DomainSelection({ onComplete, onBack }: Props) {
  const [domain, setDomain] = useState<'Tech' | 'Non-Tech'>('Tech');
  const [nonTechCategory, setNonTechCategory] = useState<'Teaching' | 'General'>('General');
  const [role, setRole] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [subject, setSubject] = useState('');
  const [isOtherRole, setIsOtherRole] = useState(false);
  const [isOtherCollege, setIsOtherCollege] = useState(false);
  const [isOtherSubject, setIsOtherSubject] = useState(false);

  const handleDomainChange = (newDomain: 'Tech' | 'Non-Tech') => {
    setDomain(newDomain);
    setRole('');
    setCollegeName('');
    setSubject('');
    setIsOtherRole(false);
    setIsOtherCollege(false);
    setIsOtherSubject(false);
  };

  const handleCategoryChange = (newCategory: 'Teaching' | 'General') => {
    setNonTechCategory(newCategory);
    setRole('');
    setCollegeName('');
    setSubject('');
    setIsOtherRole(false);
    setIsOtherCollege(false);
    setIsOtherSubject(false);
  };

  const handleComplete = () => {
    if (domain === 'Tech') {
      onComplete({ domain, role, skills: [] });
    } else if (nonTechCategory === 'Teaching') {
      onComplete({ 
        domain, 
        role: `Teacher: ${subject}`, 
        skills: [subject], 
        nonTechCategory, 
        collegeName, 
        subject 
      });
    } else {
      onComplete({ domain, role, skills: [], nonTechCategory });
    }
  };

  const isFormValid = () => {
    if (domain === 'Tech') return role.trim().length > 0;
    if (nonTechCategory === 'Teaching') return collegeName.trim().length > 0 && subject.trim().length > 0;
    return role.trim().length > 0;
  };

  return (
    <div className="space-y-12 pb-12">
      <div className="max-w-2xl">
        {onBack && (
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-6 font-medium"
          >
            <ArrowLeft size={18} /> Back to Profile
          </button>
        )}
        <h2 className="text-3xl font-bold text-slate-900 border-l-4 border-indigo-600 pl-4">Define Your Ambition</h2>
        <p className="text-slate-500 mt-2 ml-5">Choose your domain and specify your path. We'll build a tailored roadmap for your success.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button
          onClick={() => handleDomainChange('Tech')}
          className={`p-8 rounded-3xl border-2 transition-all text-left group ${
            domain === 'Tech' ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 hover:border-slate-200'
          }`}
        >
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${
            domain === 'Tech' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
          }`}>
            <Monitor size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2">Tech Domain</h3>
          <p className="text-sm text-slate-500">Engineering, Development, Data Science, AI, Cyber Security, etc.</p>
        </button>

        <button
          onClick={() => handleDomainChange('Non-Tech')}
          className={`p-8 rounded-3xl border-2 transition-all text-left group ${
            domain === 'Non-Tech' ? 'border-amber-500 bg-amber-50/50' : 'border-slate-100 hover:border-slate-200'
          }`}
        >
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${
            domain === 'Non-Tech' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
          }`}>
            <Briefcase size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2">Non-Tech Domain</h3>
          <p className="text-sm text-slate-500">Education, Management, Marketing, Business Operations, etc.</p>
        </button>
      </div>

      {domain === 'Non-Tech' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider block">Specialization Path</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => handleCategoryChange('Teaching')}
              className={`p-6 rounded-2xl border-2 flex items-center gap-4 transition-all ${
                nonTechCategory === 'Teaching' ? 'border-amber-500 bg-amber-50' : 'border-slate-100 hover:border-slate-200 bg-white'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                nonTechCategory === 'Teaching' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                <GraduationCap size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold">Teaching</p>
                <p className="text-xs text-slate-500">Education & Academic Roles</p>
              </div>
            </button>
            <button
              onClick={() => handleCategoryChange('General')}
              className={`p-6 rounded-2xl border-2 flex items-center gap-4 transition-all ${
                nonTechCategory === 'General' ? 'border-amber-500 bg-amber-50' : 'border-slate-100 hover:border-slate-200 bg-white'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                nonTechCategory === 'General' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                <Users size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold">General Careers</p>
                <p className="text-xs text-slate-500">Management, Marketing, etc.</p>
              </div>
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6 max-w-2xl bg-white p-8 rounded-3xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-8">
        {domain === 'Tech' || (domain === 'Non-Tech' && nonTechCategory === 'General') ? (
          <div className="space-y-4">
            <label className="text-sm font-semibold text-slate-700">Target Role</label>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {(domain === 'Tech' ? TECH_ROLES : NON_TECH_ROLES).map(suggestedRole => (
                <button
                  key={suggestedRole}
                  onClick={() => {
                    setRole(suggestedRole);
                    setIsOtherRole(false);
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                    role === suggestedRole && !isOtherRole
                      ? (domain === 'Tech' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-amber-500 border-amber-500 text-white')
                      : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {suggestedRole}
                </button>
              ))}
              <button
                onClick={() => {
                  setRole('');
                  setIsOtherRole(true);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                  isOtherRole
                    ? (domain === 'Tech' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-amber-500 border-amber-500 text-white')
                    : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-slate-300'
                }`}
              >
                Others
              </button>
            </div>

            {(isOtherRole || (role && !(domain === 'Tech' ? TECH_ROLES : NON_TECH_ROLES).includes(role))) && (
              <input
                className="w-full h-12 px-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 animate-in fade-in slide-in-from-top-2"
                placeholder="Type your target role..."
                value={role}
                onChange={e => setRole(e.target.value)}
                autoFocus
              />
            )}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-widest">Greater Noida Institution / College</label>
              <div className="flex flex-wrap gap-2">
                {GREATER_NOIDA_COLLEGES.map(college => (
                  <button
                    key={college}
                    onClick={() => {
                      setCollegeName(college);
                      setIsOtherCollege(false);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                      collegeName === college && !isOtherCollege
                        ? 'bg-amber-500 border-amber-500 text-white shadow-lg'
                        : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-amber-200'
                    }`}
                  >
                    {college}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setCollegeName('');
                    setIsOtherCollege(true);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                    isOtherCollege ? 'bg-amber-500 border-amber-500 text-white' : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-amber-200'
                  }`}
                >
                  Other
                </button>
              </div>
              {isOtherCollege && (
                <input
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-amber-500 animate-in fade-in slide-in-from-top-2"
                  placeholder="Type college name..."
                  value={collegeName}
                  onChange={e => setCollegeName(e.target.value)}
                  autoFocus
                />
              )}
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-widest">Target Subject</label>
              <div className="flex flex-wrap gap-2">
                {TEACHING_SUBJECTS.map(subj => (
                  <button
                    key={subj}
                    onClick={() => {
                      setSubject(subj);
                      setIsOtherSubject(false);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                      subject === subj && !isOtherSubject
                        ? 'bg-amber-500 border-amber-500 text-white shadow-lg'
                        : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-amber-200'
                    }`}
                  >
                    {subj}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setSubject('');
                    setIsOtherSubject(true);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                    isOtherSubject ? 'bg-amber-500 border-amber-500 text-white' : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-amber-200'
                  }`}
                >
                  Other
                </button>
              </div>
              {isOtherSubject && (
                <input
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-amber-500 animate-in fade-in slide-in-from-top-2"
                  placeholder="Type subject name..."
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  autoFocus
                />
              )}
            </div>
          </div>
        )}

        <button
          disabled={!isFormValid()}
          onClick={handleComplete}
          className={`w-full h-14 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg text-white ${
            domain === 'Tech' 
              ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100' 
              : 'bg-amber-500 hover:bg-amber-600 shadow-amber-100'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          Initialize AI Roadmap <Sparkles size={20} />
        </button>
      </div>
    </div>
  );
}

