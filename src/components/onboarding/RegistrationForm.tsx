import { useState } from 'react';
import { UserProfile } from '../../types';
import { ArrowRight, User, Mail, GraduationCap, Building, Phone, Calendar, Sparkles, Loader2 } from 'lucide-react';

interface Props {
  onComplete: (profile: UserProfile) => void;
  initialEmail?: string;
}

export function RegistrationForm({ onComplete, initialEmail = '' }: Props) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: initialEmail,
    course: '',
    branch: '',
    college: '',
    year: '',
    phone: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      await onComplete({ ...formData, id: Date.now().toString() });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Welcome to CareerPath AI</h2>
        <p className="text-slate-500 mt-2">Let's start by getting to know you better. This helps us personalize your roadmap.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
            <User size={16} className="text-indigo-600" /> Full Name
          </label>
          <input
            required
            className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-slate-900"
            placeholder="John Doe"
            value={formData.name}
            onChange={e => setFormData(d => ({ ...d, name: e.target.value }))}
          />
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
            <Mail size={16} className="text-indigo-600" /> Email Address
          </label>
          <input
            required
            type="email"
            className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-slate-900"
            placeholder="john@example.com"
            value={formData.email}
            onChange={e => setFormData(d => ({ ...d, email: e.target.value }))}
          />
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
            <GraduationCap size={16} className="text-indigo-600" /> Course / Degree
          </label>
          <input
            required
            className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-slate-900"
            placeholder="B.Tech Computer Science"
            value={formData.course}
            onChange={e => setFormData(d => ({ ...d, course: e.target.value }))}
          />
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
            <Sparkles size={16} className="text-indigo-600" /> Branch / Specialization
          </label>
          <input
            required
            className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-slate-900"
            placeholder="Artificial Intelligence"
            value={formData.branch}
            onChange={e => setFormData(d => ({ ...d, branch: e.target.value }))}
          />
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
            <Building size={16} className="text-indigo-600" /> College / University
          </label>
          <input
            required
            className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-slate-900"
            placeholder="Stanford University"
            value={formData.college}
            onChange={e => setFormData(d => ({ ...d, college: e.target.value }))}
          />
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={16} className="text-indigo-600" /> Year of Study
          </label>
          <select
            className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold text-slate-900 appearance-none cursor-pointer"
            value={formData.year}
            onChange={e => setFormData(d => ({ ...d, year: e.target.value }))}
          >
            <option value="">Select Year</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
            <option value="graduate">Graduate</option>
          </select>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
            <Phone size={16} className="text-indigo-600" /> Phone Number
          </label>
          <input
            required
            className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-slate-900"
            placeholder="+1 234 567 890"
            value={formData.phone}
            onChange={e => setFormData(d => ({ ...d, phone: e.target.value }))}
          />
        </div>

        <div className="md:col-span-2 pt-6">
          <button
            type="submit"
            disabled={loading}
            className="w-full md:w-auto px-12 h-16 bg-slate-900 text-white rounded-[24px] font-black text-lg flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all shadow-xl shadow-slate-100 disabled:opacity-50 active:scale-95"
          >
            {loading ? (
              <>
                <Loader2 size={24} className="animate-spin" /> Processing...
              </>
            ) : (
              <>
                Create My Career Profile <ArrowRight size={24} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
