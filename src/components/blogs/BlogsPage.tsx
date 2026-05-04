import { motion } from 'motion/react';
import { Search, Calendar, User, ArrowRight, Tag, Sparkles, ChevronLeft } from 'lucide-react';
import { Step } from '../../types';
import { Navbar } from '../layout/Navbar';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'How AI is Changing the 2026 Job Market',
    excerpt: 'Traditional roles are evolving. Discover how to leverage AI tools to stay ahead of the curve in a competitive landscape.',
    author: 'Dr. Sarah Chen',
    date: 'May 1, 2026',
    category: 'Future of Work',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    readTime: '6 min read'
  },
  {
    id: '2',
    title: 'Top 10 Resume Mistakes to Avoid in 2026',
    excerpt: 'ATS systems have become smarter. Learn the latest optimization techniques to ensure your resume gets seen by human eyes.',
    author: 'Marcus Thorne',
    date: 'April 28, 2026',
    category: 'Career Advice',
    image: 'https://images.unsplash.com/photo-1586281380349-631531a744c2?auto=format&fit=crop&q=80&w=800',
    readTime: '4 min read'
  },
  {
    id: '3',
    title: 'The Rise of Prompt Engineering as a Core Skill',
    excerpt: 'It\'s not just for devs anymore. Why every professional needs to master the art of talking to AI in 2026.',
    author: 'Elena Rodriguez',
    date: 'April 25, 2026',
    category: 'Skills',
    image: 'https://images.unsplash.com/photo-1675271591211-126ad94e495d?auto=format&fit=crop&q=80&w=800',
    readTime: '8 min read'
  },
  {
    id: '4',
    title: 'Mastering the AI-Assisted Interview',
    excerpt: 'Companies are using AI to interview you – here is how you can use AI to prepare and excel in those sessions.',
    author: 'James Wilson',
    date: 'April 20, 2026',
    category: 'Interviews',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800',
    readTime: '5 min read'
  },
  {
    id: '5',
    title: 'Building a Personal Brand in the Age of LLMs',
    excerpt: 'When content is everywhere, your unique voice matters more than ever. Tips on standing out from the algorithmic noise.',
    author: 'Sophie Zhang',
    date: 'April 15, 2026',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=800',
    readTime: '7 min read'
  }
];

interface Props {
  onBack: () => void;
  onNavigate: (step: Step) => void;
  onStart: () => void;
}

export function BlogsPage({ onBack, onNavigate, onStart }: Props) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar currentStep="blogs" onNavigate={onNavigate} onStart={onStart} />

      {/* Search & Header Section */}
      <section className="pt-32 pb-16 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4">
              <button 
                onClick={onBack}
                className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-indigo-600 uppercase tracking-widest transition-colors mb-4"
              >
                <ChevronLeft size={16} /> Back to Home
              </button>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-none uppercase">
                Career <span className="text-indigo-600">Insights</span>
              </h1>
              <p className="text-xl text-slate-500 font-medium max-w-xl">
                Expert advice on navigating the modern job market, mastering AI tools, and accelerating your growth.
              </p>
            </div>
            <div className="w-full md:w-96 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Search articles..."
                className="w-full h-14 pl-12 pr-6 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative bg-slate-900 rounded-[48px] overflow-hidden flex flex-col lg:flex-row shadow-2xl"
          >
            <div className="lg:w-1/2 h-80 lg:h-auto overflow-hidden">
              <img 
                src={BLOG_POSTS[0].image} 
                alt="Featured" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center space-y-8">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full">Featured</span>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{BLOG_POSTS[0].category}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight uppercase">
                {BLOG_POSTS[0].title}
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed font-medium">
                {BLOG_POSTS[0].excerpt}
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold border border-slate-700">
                    S
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-white leading-none">{BLOG_POSTS[0].author}</p>
                    <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-tighter">{BLOG_POSTS[0].date}</p>
                  </div>
                </div>
                <div className="h-6 w-px bg-slate-800" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{BLOG_POSTS[0].readTime}</span>
              </div>
              <button className="group px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-sm flex items-center gap-2 hover:bg-indigo-500 hover:text-white transition-all w-fit uppercase tracking-widest">
                Read Article <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grid Posts */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {BLOG_POSTS.slice(1).map((post, i) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group flex flex-col bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden"
              >
                <div className="h-64 overflow-hidden relative">
                   <div className="absolute top-4 left-4 z-10">
                     <span className="px-3 py-1 bg-white/90 backdrop-blur text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-lg shadow-sm">
                       {post.category}
                     </span>
                   </div>
                   <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                   />
                </div>
                <div className="p-8 space-y-6 flex-1 flex flex-col">
                  <div className="space-y-4 flex-1">
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight uppercase group-hover:text-indigo-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-500 font-medium leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <User size={14} className="text-indigo-600" />
                       <span className="text-xs font-bold text-slate-900">{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <Calendar size={14} className="text-slate-400" />
                       <span className="text-[10px] font-bold text-slate-400 uppercase">{post.date}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          
          <div className="pt-20 text-center">
            <button className="px-10 py-5 bg-white border-2 border-slate-100 text-slate-400 rounded-2xl font-black text-lg hover:text-slate-900 hover:border-slate-200 transition-all uppercase tracking-widest">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-indigo-600">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-10 text-white">
            <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto backdrop-blur-xl">
              <Sparkles size={40} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none uppercase">Stay ahead of the curve</h2>
            <p className="text-indigo-100 text-xl font-medium max-w-2xl mx-auto">
              Get weekly career insights, industry trends, and curated job opportunities sent straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row items-center gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full h-16 px-6 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-indigo-200 outline-none focus:bg-white/20 transition-all font-medium"
              />
              <button className="w-full sm:w-auto px-10 h-16 bg-white text-indigo-600 rounded-2xl font-black text-lg hover:bg-indigo-50 transition-all active:scale-95 whitespace-nowrap shadow-xl">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
