import { useState, useEffect } from 'react';
import { improveResumeContent } from '../../services/geminiService';
import { UserProfile, CareerGoal } from '../../types';
import { motion } from 'motion/react';
import { Download, Loader2, Sparkles, Layout, Mail, Phone, MapPin, Globe, CheckCircle2, ArrowLeft, ArrowUpRight } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface Props {
  profile: UserProfile;
  goal: CareerGoal;
  onBack?: () => void;
  onNext?: () => void;
}

export function ResumeGenerator({ profile, goal, onBack, onNext }: Props) {
  const [optimized, setOptimized] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    async function initResume() {
      setLoading(true);
      try {
        const data = await improveResumeContent({ ...profile, ...goal });
        setOptimized(data);
      } catch (error) {
        console.error("Resume optimization failed", error);
      } finally {
        setLoading(false);
      }
    }
    initResume();
  }, [profile, goal]);

  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const container = document.getElementById('resume-container');
      if (container) {
        const containerWidth = container.offsetWidth - 64; // Account for padding
        const resumeWidth = 794; // 210mm in px approx
        if (containerWidth < resumeWidth) {
          setScale(containerWidth / resumeWidth);
        } else {
          setScale(1);
        }
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [loading]);

  const downloadPDF = async () => {
    const resumeEl = document.getElementById('resume-preview');
    if (!resumeEl) return;
    
    setExporting(true);
    try {
      // Temporarily remove transform for high-quality capture
      const originalTransform = resumeEl.style.transform;
      resumeEl.style.transform = 'none';
      
      const canvas = await html2canvas(resumeEl, { 
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      resumeEl.style.transform = originalTransform;
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${profile.name}_Resume.pdf`);
    } catch (error) {
      console.error("PDF generation failed", error);
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
          <Sparkles size={24} className="absolute inset-0 m-auto text-indigo-400" />
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold text-slate-900">AI Tailoring in Progress</h3>
          <p className="text-slate-500 max-w-sm mt-2">Optimizing your experience and skills for ATS algorithms targeting {goal.role}.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      {onBack && (
        <div className="flex justify-start">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-all font-medium shadow-sm active:scale-95"
          >
            <ArrowLeft size={18} /> Back to Results
          </button>
        </div>
      )}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2 text-indigo-600 font-bold uppercase tracking-widest text-xs">
            <Layout size={14} /> Ready for Applications
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">ATS Friendly Resume</h2>
          <p className="text-slate-500 mt-2">Your data has been restructured to maximize visibility in recruitment systems.</p>
        </div>
        <button
          onClick={downloadPDF}
          disabled={exporting}
          className="px-10 h-14 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50"
        >
          {exporting ? <Loader2 size={20} className="animate-spin" /> : <><Download size={20} /> Download PDF Version</>}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Editor Controls */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-bold flex items-center gap-2 text-slate-900">
              <Sparkles size={18} className="text-indigo-500" /> AI Optimization Summary
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={18} />
                <p className="text-xs font-medium text-emerald-800">Keywords for "{goal.role}" have been naturally integrated into your summary and skills.</p>
              </div>
              <div className="flex items-start gap-3 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                <CheckCircle2 className="text-indigo-500 shrink-0 mt-0.5" size={18} />
                <p className="text-xs font-medium text-indigo-800">Action verbs like "developed", "orchestrated", and "optimized" are prioritized for better ATS scoring.</p>
              </div>
            </div>
            <div className="pt-4 space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Next Steps</h4>
              {onNext && (
                <button 
                  onClick={onNext}
                  className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                >
                  View Matching Jobs <ArrowUpRight size={18} />
                </button>
              )}
              <p className="text-[10px] text-slate-400 font-medium">Your resume is now optimized for the current job market trends.</p>
            </div>
          </div>
        </div>

        {/* Resume Preview */}
        <div className="lg:col-span-3" id="resume-container">
          <div className="bg-slate-500 p-4 sm:p-8 rounded-[40px] shadow-2xl overflow-hidden min-h-[500px] flex justify-center items-start">
            <div className="min-w-fit" style={{ height: `${297 * scale}mm` }}>
              <div 
                id="resume-preview"
                className="w-[210mm] min-h-[297mm] bg-white p-12 text-[#1a1a1a] font-serif shadow-xl origin-top"
                style={{ 
                  fontFamily: 'Times New Roman, serif',
                  transform: `scale(${scale})`,
                }}
              >
                <div className="text-center border-b-2 border-[#0f172a] pb-8 mb-8">
                  <h1 className="text-4xl font-bold uppercase tracking-tight mb-4 text-[#0f172a]">{profile.name}</h1>
                  <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 text-sm text-[#475569]">
                    <span className="flex items-center gap-1"><Mail size={12} /> {profile.email}</span>
                    <span className="flex items-center gap-1"><Phone size={12} /> {profile.phone}</span>
                    <span className="flex items-center gap-1"><MapPin size={12} /> {profile.college}</span>
                    <span className="flex items-center gap-1"><Globe size={12} /> portfolio.com</span>
                  </div>
                </div>

                <div className="space-y-8">
                  <section>
                    <h2 className="text-lg font-bold uppercase border-b border-[#cbd5e1] mb-3 tracking-widest text-[#0f172a]">Summary</h2>
                    <p className="text-sm leading-relaxed text-[#1a1a1a]">{optimized?.Summary || "Highly motivated professional dedicated to continuous learning and excellence in the field."}</p>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold uppercase border-b border-[#cbd5e1] mb-3 tracking-widest text-[#0f172a]">Education</h2>
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-md font-bold italic text-[#0f172a]">{profile.college}</h3>
                          <p className="text-sm text-[#475569]">{profile.course} | {profile.branch}</p>
                        </div>
                        <span className="text-sm font-bold text-[#0f172a]">Class of 202{profile.year}</span>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold uppercase border-b border-[#cbd5e1] mb-3 tracking-widest text-[#0f172a]">Skills</h2>
                    <div className="text-sm leading-relaxed text-[#1a1a1a]">
                      <p><span className="font-bold text-[#0f172a]">Core Competencies:</span> {optimized?.Skills || goal.skills.join(", ")}</p>
                    </div>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold uppercase border-b border-[#cbd5e1] mb-3 tracking-widest text-[#0f172a]">Experience & Projects</h2>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <h3 className="text-md font-bold italic text-[#0f172a]">Aspiring {goal.role}</h3>
                        <ul className="text-sm list-disc pl-5 space-y-3 text-[#1a1a1a] max-w-none">
                          {optimized?.Experience?.map((exp: any, i: number) => {
                            if (typeof exp === 'string') return <li key={i}>{exp}</li>;
                            return (
                              <li key={i} className="list-none -ml-5 space-y-1">
                                <div className="flex justify-between items-baseline">
                                  <h4 className="font-bold text-[#0f172a]">{exp.role}</h4>
                                  <span className="text-[10px] font-bold uppercase text-[#64748b]">{exp.duration}</span>
                                </div>
                                <div className="flex justify-between text-[11px] italic text-[#475569] mb-1">
                                  <span>{exp.organization}</span>
                                  <span>{exp.location}</span>
                                </div>
                                <ul className="list-disc pl-5 space-y-1">
                                  {Array.isArray(exp.responsibilities) ? exp.responsibilities.map((r: string, j: number) => (
                                    <li key={j} className="text-[12px] leading-relaxed">{r}</li>
                                  )) : <li className="text-[12px] leading-relaxed">{exp.responsibilities}</li>}
                                </ul>
                              </li>
                            );
                          }) || (
                            <>
                              <li>Actively developing skills in {goal.skills.join(", ")} through rigorous coursework.</li>
                              <li>Pursuing industry-relevant certifications and projects as outlined by AI Mentor.</li>
                            </>
                          )}
                        </ul>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
