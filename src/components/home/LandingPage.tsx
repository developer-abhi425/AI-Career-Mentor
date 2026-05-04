import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Target, Map, ShieldCheck, Briefcase, ChevronRight, Zap } from 'lucide-react';
import { Step } from '../../types';
import { Navbar } from '../layout/Navbar';

interface Props {
  onStart: () => void;
  onNavigate: (step: Step) => void;
}

export function LandingPage({ onStart, onNavigate }: Props) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar currentStep="landing" onNavigate={onNavigate} onStart={onStart} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-indigo-50/50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-sky-50/50 rounded-full blur-3xl opacity-50" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 text-xs font-black uppercase tracking-widest mx-auto"
            >
              <Zap size={14} fill="currentColor" />
              The Future of Career Growth
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight leading-[0.9] uppercase">
                Build your <span className="text-indigo-600">Dream Career</span> with AI
              </h1>
              <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
                Personalized roadmaps, expert-level skill assessments, and ATS-optimized resumes. All in one place, powered by advanced artificial intelligence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button 
                onClick={onStart}
                className="group px-10 py-6 bg-slate-900 text-white rounded-[24px] font-black text-xl flex items-center gap-3 hover:bg-indigo-600 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-indigo-200"
              >
                Get Started Free <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-6 bg-white border-2 border-slate-100 text-slate-400 rounded-[24px] font-black text-xl hover:text-slate-900 hover:border-slate-200 transition-all">
                Watch Demo
              </button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-4 flex flex-wrap items-center justify-center gap-8"
            >
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" referrerPolicy="no-referrer" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-indigo-600 flex items-center justify-center text-[10px] font-black text-white">
                  +2K
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm font-black text-slate-900 leading-none">Trust by 10,000+ Students</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Across 150+ Industries</p>
              </div>
            </motion.div>
          </div>
          
          {/* Stats moved inside hero for better balance */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-20 mt-10 border-t border-slate-100"
          >
            {[
              { label: 'Success Rate', val: '98%' },
              { label: 'Partners', val: '500+' },
              { label: 'Assessments', val: '10k+' },
              { label: 'Resumes', val: '25k+' },
            ].map((stat, i) => (
              <div key={i} className="text-center lg:text-left space-y-1">
                <p className="text-4xl font-black text-slate-900 leading-none">{stat.val}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Everything you need to succeed</h2>
            <p className="text-slate-500 font-medium max-w-xl mx-auto">We've built the ultimate toolkit for modern professionals and fresh graduates.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Target className="text-indigo-600" size={32} />,
                title: "Skill Assessment",
                desc: "Identify your strengths and gaps with dynamic AI-powered domain quizzes."
              },
              {
                icon: <Map className="text-indigo-600" size={32} />,
                title: "Custom Roadmaps",
                desc: "Detailed learning paths tailored to your specific career goals and skill level."
              },
              {
                icon: <ShieldCheck className="text-indigo-600" size={32} />,
                title: "ATS Resume",
                desc: "Generate professional resumes optimized for Applicant Tracking Systems."
              }
            ].map((feature, i) => (
              <motion.div 
                whileHover={{ y: -10 }}
                key={i} 
                className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm space-y-6"
              >
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center">
                  {feature.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">{feature.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                </div>
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                  View Details <ChevronRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
           <div className="bg-slate-900 rounded-[48px] p-12 md:p-20 text-white flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
              <div className="space-y-8 relative z-10 max-w-xl">
                 <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight uppercase">Ready to transform your career?</h2>
                 <p className="text-slate-400 text-lg font-medium">Join thousands of students who have already landed their dream jobs using CareerPath AI.</p>
                 <button 
                  onClick={onStart}
                  className="px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-lg hover:bg-slate-100 transition-all flex items-center gap-3 active:scale-95"
                 >
                   Start Free Today <Zap size={20} fill="currentColor" />
                 </button>
              </div>
              <div className="relative group shrink-0">
                <div className="absolute -inset-4 bg-indigo-500/20 blur-3xl rounded-full" />
                <div className="w-64 h-64 md:w-80 md:h-80 bg-slate-800 rounded-[64px] border border-slate-700 p-8 rotate-6 group-hover:rotate-0 transition-transform duration-500 flex flex-col justify-end">
                   <div className="space-y-4">
                      <div className="w-12 h-2 bg-indigo-500 rounded-full" />
                      <div className="w-full h-8 bg-slate-700 rounded-xl" />
                      <div className="w-2/3 h-8 bg-slate-700 rounded-xl" />
                   </div>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Sparkles size={16} />
            </div>
            <span className="font-black text-xl text-slate-900 tracking-tighter uppercase">CareerPath AI</span>
          </div>
          <div className="flex gap-8 text-sm font-bold text-slate-400 uppercase tracking-widest">
             <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
             <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
             <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
          <p className="text-sm font-medium text-slate-400">© 2026 CareerPath AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
