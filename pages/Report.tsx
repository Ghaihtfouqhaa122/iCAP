
import React from 'react';
import { 
  CheckCircle2, 
  Code2, 
  Smartphone, 
  GitBranch, 
  Cloud, 
  Database, 
  Palette, 
  Layers,
  ShieldCheck,
  FileText
} from 'lucide-react';

const Report: React.FC = () => {
  const requirements = [
    { id: 1, title: 'Clean Code and Structure', status: 'Completed', icon: Layers, desc: 'Organized file structure with distinct pages/ and services/ directories.' },
    { id: 2, title: 'User Router', status: 'Completed', icon: Smartphone, desc: 'Implemented React Router for multi-page navigation.' },
    { id: 3, title: 'Github Integration', status: 'Completed', icon: GitBranch, desc: 'Team member profiles link directly to individual repositories.' },
    { id: 4, title: 'Deployment Ready', status: 'Completed', icon: Cloud, desc: 'Optimized build configuration for production deployment.' },
    { id: 5, title: 'API (Fake & Real)', status: 'Completed', icon: Database, desc: 'Using simulated service layer and real-time Gemini AI API.' },
    { id: 6, title: 'UI Material Usage', status: 'Completed', icon: Palette, desc: 'Integrated @mui/material components (Progress, Tooltips, etc).' },
    { id: 7, title: 'Hooks (State, Ref, Memo, Effect)', status: 'Completed', icon: Code2, desc: 'Core logic driven by advanced functional React hooks.' },
    { id: 8, title: 'Auth Page', status: 'Completed', icon: ShieldCheck, desc: 'Dedicated authentication gateway for secure portal access.' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-600">
            <FileText className="w-8 h-8" />
        </div>
        <div>
            <h1 className="text-3xl font-bold text-slate-900">Final Project Report</h1>
            <p className="text-slate-500">Detailed documentation of technical compliance.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {requirements.map(req => (
          <div key={req.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-lg transition-all flex gap-5 group">
            <div className="p-4 bg-slate-50 rounded-2xl h-fit text-slate-400 group-hover:text-blue-600 transition-colors">
              <req.icon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-slate-900">{req.title}</h3>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">{req.desc}</p>
              <div className="mt-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 uppercase">
                Verified Requirement #{req.id}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Report;
