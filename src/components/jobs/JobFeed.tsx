import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Building2, Calendar, ArrowUpRight, Search, Filter, Sparkles, Star, ArrowLeft } from 'lucide-react';
import { CareerGoal } from '../../types';

interface Props {
  careerGoal: CareerGoal | null;
  onBack?: () => void;
}

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  postedAt: string;
  salary: string;
  relevance: number;
}

export function JobFeed({ careerGoal, onBack }: Props) {
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    // Simulate fetching jobs based on career goal
    const timer = setTimeout(() => {
      const mockJobs: Job[] = [
        {
          id: '1',
          title: careerGoal?.role || 'Software Engineer',
          company: 'TechFlow Solutions',
          location: 'San Francisco, CA',
          type: 'Full-time',
          postedAt: '2h ago',
          salary: '$120k - $160k',
          relevance: 98
        },
        {
          id: '2',
          title: `Junior ${careerGoal?.role || 'Developer'}`,
          company: 'Innovate AI',
          location: 'Remote',
          type: 'Full-time',
          postedAt: '5h ago',
          salary: '$80k - $110k',
          relevance: 95
        },
        {
          id: '3',
          title: `Senior ${careerGoal?.role || 'Product Designer'}`,
          company: 'Nexus Creative',
          location: 'Austin, TX',
          type: 'Contract',
          postedAt: '1d ago',
          salary: '$140k - $180k',
          relevance: 88
        },
        {
          id: '4',
          title: careerGoal?.role || 'System Architect',
          company: 'Global Systems Inc.',
          location: 'New York, NY',
          type: 'Full-time',
          postedAt: '2d ago',
          salary: '$170k - $220k',
          relevance: 85
        }
      ];
      setJobs(mockJobs);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [careerGoal]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <ArrowLeft size={24} />
            </button>
          )}
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Job Feed</h2>
            <p className="text-slate-500 font-medium">Curated opportunities matching your {careerGoal?.role} career path.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-indigo-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Filter jobs..."
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all w-full sm:w-64"
            />
          </div>
          <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4 animate-pulse">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="h-6 w-48 bg-slate-100 rounded" />
                  <div className="h-4 w-32 bg-slate-50 rounded" />
                </div>
                <div className="w-12 h-6 bg-slate-100 rounded-full" />
              </div>
              <div className="flex gap-4">
                <div className="h-4 w-24 bg-slate-50 rounded" />
                <div className="h-4 w-24 bg-slate-50 rounded" />
              </div>
            </div>
          ))
        ) : (
          jobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white border border-slate-200 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 rounded-2xl p-6 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex gap-5">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors shrink-0">
                    <Building2 size={28} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{job.title}</h3>
                      {job.relevance > 90 && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full uppercase">
                          <Star size={10} fill="currentColor" /> Perfect Match
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 font-medium">
                      <span className="flex items-center gap-1.5"><Building2 size={14} /> {job.company}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={14} /> {job.location}</span>
                      <span className="flex items-center gap-1.5"><Calendar size={14} /> {job.postedAt}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 shrink-0">
                  <div className="text-right">
                    <p className="text-lg font-black text-slate-900">{job.salary}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{job.type}</p>
                  </div>
                  <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition-all group/btn shadow-lg shadow-slate-100">
                    Apply Now <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded-lg border border-slate-100">AI Verified</span>
                  <span className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded-lg border border-slate-100">Flexible</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <Sparkles size={14} className="text-indigo-500" />
                  Relativity Score: <span className="text-indigo-600">{job.relevance}%</span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <div className="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-lg">
          <h3 className="text-2xl font-black tracking-tight uppercase">Get Instant Alerts</h3>
          <p className="text-indigo-100 font-medium italic">We'll notify you as soon as a job matching your profile and roadmap is posted.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white/40 w-full placeholder:text-white/40"
            />
            <button className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold text-sm shrink-0 hover:bg-slate-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
        <Briefcase size={200} className="absolute -right-10 -bottom-10 text-white/5 rotate-12" />
      </div>
    </div>
  );
}
