
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  BrainCircuit, 
  Code, 
  Sparkles,
  PenTool,
  BookOpen
} from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="space-y-0">
      <section className="relative text-white py-32 md:py-48 overflow-hidden flex flex-col items-center min-h-[600px] justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.alwatanvoice.com/news/large/62c82489-bcff-4890-b47a-37f08be818c8.jpg" 
            alt="An-Najah National University" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#020617]/85 backdrop-blur-[1px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-block px-5 py-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 mb-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-indigo-400">CAP Students Platform</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.3]">
            Your Guide Through <br />
            <span className="mt-4 inline-block bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-3 rounded-[1.5rem] shadow-2xl shadow-blue-500/30">CAP Specialization</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300/90 max-w-2xl mx-auto mb-14 leading-relaxed font-medium">
            From understanding the Computer Science specialization to exploring study paths and tracks, iCAP brings everything CAP students need into one clear platform.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
            <a 
              href="https://www.najah.edu/en/academic/undergraduate-programs/program/computer-science-apprenticeship-program/info-card/" 
              target="_blank" 
              rel="noreferrer" 
              className="px-10 py-4.5 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20 flex items-center gap-2"
            >
              Explore CAP Program
            </a>
            <Link to="/search" className="px-10 py-4.5 rounded-2xl bg-slate-800/60 border border-slate-700/50 text-slate-200 font-bold hover:bg-slate-800/80 transition-all">Discover Your Path</Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 font-serif italic tracking-tight">Academic Pathways</h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto font-medium">The specialization spans four years (130 credit hours), with paths in AI or Software Engineering.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
             <div className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-sm">
               <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center mb-6"><BookOpen className="w-6 h-6" /></div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">Core Foundations</h3>
               <p className="text-slate-500 text-sm mb-6">Build a strong foundation in CS fundamentals during the first two years.</p>
               <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">65 Credit Hours</div>
             </div>
            <div className="bg-white rounded-[2rem] border border-slate-200 p-8 hover:shadow-2xl transition-all group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6"><BrainCircuit className="w-6 h-6" /></div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Artificial Intelligence</h3>
              <p className="text-slate-600 text-sm mb-6">Dive into ML, Neural Networks, and Robotics aligned with job market demands.</p>
              <Link to="/search?track=AI" className="text-blue-600 text-sm font-bold flex items-center gap-1">Explore Track <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="bg-white rounded-[2rem] border border-slate-200 p-8 hover:shadow-2xl transition-all group">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6"><Code className="w-6 h-6" /></div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Software Engineering</h3>
              <p className="text-slate-600 text-sm mb-6">Focus on building scalable systems, web technologies, and modern architecture.</p>
              <Link to="/search?track=SE" className="text-emerald-600 text-sm font-bold flex items-center gap-1">Explore Track <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="bg-stone-100 rounded-[3rem] p-12 flex flex-col md:flex-row items-center gap-12 border border-stone-200 shadow-sm">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-stone-900 font-bold text-xs uppercase tracking-widest shadow-sm mb-6">
              <PenTool className="w-4 h-4" /> Professional Review
            </div>
            <h2 className="text-4xl font-bold text-stone-900 mb-6 font-serif leading-tight">Advisor's perspective on career goals.</h2>
            <p className="text-stone-600 text-lg mb-8 font-medium">Our AI Career Advisor provides professional feedback on soft skills and industry trends to ensure academic resilience.</p>
            <Link to="/mentor" className="inline-flex items-center px-10 py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-all shadow-xl shadow-stone-200">
              Consult Advisor <Sparkles className="ml-2 w-5 h-5 text-indigo-400" />
            </Link>
          </div>
          <div className="flex-1 w-full relative">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-stone-100 transform rotate-2">
              <p className="font-serif text-stone-700 italic text-lg">"Your progress in core years is impressive. Given your interest in AI, I recommend diving deeper into Advanced Calculus next semester..."</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
