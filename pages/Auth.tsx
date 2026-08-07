
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout, Mail, Lock, User, ArrowRight, Sparkles, BrainCircuit, Code, BookOpen, Calendar } from 'lucide-react';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [track, setTrack] = useState<'AI' | 'SE'>('AI');
  const [creditHours, setCreditHours] = useState('');
  const [enrollmentYear, setEnrollmentYear] = useState<string>(new Date().getFullYear().toString());
  const emailInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, [isLogin]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Logic to determine display name
    const nameToUse = (!isLogin && fullName) ? fullName : email.split('@')[0];
    
    // Parse credit hours, ensuring it's a number between 0 and 130
    const hours = creditHours ? Math.min(130, Math.max(0, parseInt(creditHours) || 0)) : 0;
    
    // Parse enrollment year
    const startYear = parseInt(enrollmentYear) || new Date().getFullYear();

    // Construct the new profile object
    const userProfile = {
      name: nameToUse,
      email: email,
      major: 'Computer Science',
      creditHours: !isLogin ? hours : 0,
      // If registering, use selected track. If logging in, defaults to AI
      track: !isLogin ? track : 'AI',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(nameToUse)}&background=2563eb&color=fff`,
      enrollmentYear: !isLogin ? startYear : 2022 // Default to 2022 for login demo
    };

    localStorage.setItem('icap_profile', JSON.stringify(userProfile));
    localStorage.setItem('icap_user_token', 'active');
    
    window.dispatchEvent(new Event('auth-change'));
    
    navigate('/');
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-blue-200">
            <Layout className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome to iCAP</h1>
          <p className="text-slate-500 mt-2">Manage your CAP specialization journey</p>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-2xl shadow-slate-200/50">
          <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${isLogin ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
              Login
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${!isLogin ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all"
                      required={!isLogin}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-1">Enrollment</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <select 
                        value={enrollmentYear}
                        onChange={(e) => setEnrollmentYear(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all appearance-none text-sm"
                        required={!isLogin}
                      >
                        {years.map(year => (
                          <option key={year} value={year}>{year}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-1">Credit Hours</label>
                    <div className="relative">
                      <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="number" 
                        value={creditHours}
                        onChange={(e) => setCreditHours(e.target.value)}
                        placeholder="0 - 130"
                        min="0"
                        max="130"
                        className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all text-sm"
                        required={!isLogin}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-1">Select Specialization</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setTrack('AI')}
                      className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${
                        track === 'AI' 
                          ? 'border-blue-600 bg-blue-50 text-blue-700' 
                          : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      <BrainCircuit className="w-6 h-6" />
                      <span className="font-bold text-sm">AI Track</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTrack('SE')}
                      className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${
                        track === 'SE' 
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700' 
                          : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      <Code className="w-6 h-6" />
                      <span className="font-bold text-sm">SE Track</span>
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">University Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  ref={emailInputRef}
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@najah.edu"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100 mt-6"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
             <div className="inline-flex items-center gap-2 text-slate-400 text-xs font-medium">
               <Sparkles className="w-3 h-3 text-blue-500" />
               University Credentials Required
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
