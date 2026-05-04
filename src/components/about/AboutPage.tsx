import { motion } from 'motion/react';
import { Target, Map, ShieldCheck, Briefcase, Sparkles, Zap, GraduationCap, Trophy, ArrowRight } from 'lucide-react';
import { Step } from '../../types';
import { Navbar } from '../layout/Navbar';

interface Props {
  onNavigate: (step: Step) => void;
  onStart: () => void;
}

export function AboutPage({ onNavigate, onStart }: Props) {
  const features = [
    {
      icon: <Map className="text-indigo-600" size={32} />,
      title: "Personalized Roadmaps",
      description: "AI-generated step-by-step career paths tailored to your specific goals and current skill level."
    },
    {
      icon: <ShieldCheck className="text-emerald-600" size={32} />,
      title: "Skill Assessments",
      description: "Rigorous quizzes and practical tests designed by industry experts to validate your technical expertise."
    },
    {
      icon: <Briefcase className="text-sky-600" size={32} />,
      title: "ATS-Optimized Resumes",
      description: "Smart resume builder that ensures your profile passes through automated filters and catches the eye of recruiters."
    },
    {
      icon: <Target className="text-rose-600" size={32} />,
      title: "Domain Selection",
      description: "Not sure where to go? Our AI analyzes your interests to suggest the most lucrative and rewarding career domains."
    },
    {
      icon: <GraduationCap className="text-amber-600" size={32} />,
      title: "Educational Guidance",
      description: "Curated learning resources and course recommendations for every milestone in your journey."
    },
    {
      icon: <Trophy className="text-indigo-600" size={32} />,
      title: "Career Growth",
      description: "Ongoing support and insights into job market trends to keep you ahead of the competition."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentStep="about" onNavigate={onNavigate} onStart={onStart} />

      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-6 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-white border border-slate-200 rounded-full shadow-sm"
          >
            <Sparkles size={16} className="text-indigo-600" />
            <span className="text-xs font-black uppercase tracking-widest text-slate-600">Empowering the next generation</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-slate-900 tracking-tight leading-none uppercase max-w-5xl mx-auto"
          >
            Your AI-Powered <span className="text-indigo-600">Career Architect</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            We bridge the gap between education and employment by providing students with the tools, guidance, and validation needed to succeed in the modern job market.
          </motion.p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10 text-left">
              <div className="space-y-4">
                <h2 className="text-sm font-black text-indigo-600 uppercase tracking-[0.2em]">Our Mission</h2>
                <h3 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight uppercase leading-none">
                  Democratizing <span className="block italic font-serif lowercase text-slate-400 font-medium tracking-normal">Elite</span> Career Mentorship
                </h3>
              </div>
              <div className="space-y-6 text-lg text-slate-500 font-medium leading-relaxed">
                <p>
                  Most students graduate without a clear roadmap or the specific skills that employers are actually looking for. We founded CareerPath AI to change that.
                </p>
                <p>
                  By leveraging advanced artificial intelligence, we provide personalized guidance that was previously only available through expensive private consultants or elite networking circles.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-6">
                <button 
                  onClick={onStart}
                  className="px-10 py-5 bg-slate-900 text-white rounded-[24px] font-black text-lg flex items-center gap-3 hover:bg-indigo-600 transition-all active:scale-95 shadow-2xl shadow-indigo-100"
                >
                  Join 10K+ Students <ArrowRight size={20} />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="h-64 bg-slate-100 rounded-[40px] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600" alt="Team" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-square bg-indigo-600 rounded-[40px] flex items-center justify-center p-8 text-center text-white">
                  <div className="space-y-2">
                    <p className="text-5xl font-black italic font-serif">AI</p>
                    <p className="text-xs font-black uppercase tracking-widest text-indigo-200">First Approach</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6 pt-12">
                <div className="aspect-square bg-slate-900 rounded-[40px] flex items-center justify-center p-8 text-center text-white">
                  <div className="space-y-2">
                    <p className="text-4xl font-black">100%</p>
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400">Data Driven</p>
                  </div>
                </div>
                <div className="h-64 bg-sky-50 rounded-[40px] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600" alt="Meeting" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we provide */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-sm font-black text-indigo-600 uppercase tracking-[0.2em]">Our Ecosystem</h2>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight uppercase leading-none">
              Everything you need <br /> to <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">Level Up</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4">{feature.title}</h4>
                <p className="text-slate-500 font-medium leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="relative bg-slate-900 rounded-[56px] p-12 md:p-24 overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="space-y-8 text-center lg:text-left max-w-2xl">
                <h3 className="text-4xl md:text-7xl font-black text-white uppercase leading-[0.9] tracking-tight">
                  Ready to architect <br /> your <span className="text-indigo-400">Future?</span>
                </h3>
                <p className="text-xl text-slate-400 font-medium leading-relaxed">
                  Join thousands of students who are already using CareerPath AI to build their dream careers. No credit card required.
                </p>
              </div>
              <button 
                onClick={onStart}
                className="group px-12 py-8 bg-white text-slate-900 rounded-[32px] font-black text-2xl flex items-center gap-4 hover:bg-indigo-400 hover:text-white transition-all hover:scale-105 active:scale-95 shadow-2xl"
              >
                Get Started Now <Zap size={24} fill="currentColor" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
