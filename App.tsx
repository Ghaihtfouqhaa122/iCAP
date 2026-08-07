
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home as HomeIcon, 
  Search as SearchIcon, 
  Users, 
  Heart, 
  User, 
  Layout,
  Menu,
  X,
  Bell,
  Sparkles,
  LogIn,
  LogOut
} from 'lucide-react';

import Home from './pages/Home';
import Profile from './pages/Profile';
import Search from './pages/Search';
import Favorites from './pages/Favorites';
import Community from './pages/Community';
import Mentor from './pages/Mentor';
import Auth from './pages/Auth';
import Notifications from './pages/Notifications';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('icap_user_token');
      setIsAuthenticated(!!token);
    };
    
    checkAuth();
    window.addEventListener('auth-change', checkAuth);
    return () => window.removeEventListener('auth-change', checkAuth);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('icap_user_token');
    setIsAuthenticated(false);
    window.dispatchEvent(new Event('auth-change'));
    navigate('/auth');
  };

  const navItems = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Search', path: '/search', icon: SearchIcon },
    { name: 'Community', path: '/community', icon: Users },
    { name: 'Favorites', path: '/favorites', icon: Heart },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const getIconColor = (name: string, isActive: boolean) => {
    if (isActive) return 'text-white';
    switch(name) {
      case 'Notifications': return 'text-orange-400';
      case 'Favorites': return 'text-pink-400';
      case 'Search': return 'text-indigo-400';
      case 'Home': return 'text-blue-400';
      default: return 'text-slate-400';
    }
  };

  if (location.pathname === '/auth') return null;

  return (
    <nav className="bg-white sticky top-0 z-50 py-3 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
                <Layout className="w-6 h-6 text-white" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">iCAP</span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className={`w-3.5 h-3.5 mr-1.5 ${getIconColor(item.name, isActive)}`} />
                  {item.name}
                </Link>
              );
            })}
            
            <div className="h-6 w-px bg-slate-200 mx-2"></div>
            
            {isAuthenticated ? (
              <button 
                onClick={handleSignOut}
                className="flex items-center px-5 py-2 rounded-full text-sm font-bold bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-600 transition-all gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            ) : (
              <Link 
                to="/auth" 
                className="flex items-center px-5 py-2 rounded-full text-sm font-bold bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-md hover:shadow-lg gap-2"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
             {isAuthenticated ? (
               <button onClick={handleSignOut} className="text-slate-900 font-bold text-sm">Sign Out</button>
             ) : (
               <Link to="/auth" className="text-slate-900 font-bold text-sm">Sign In</Link>
             )}
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-400">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 shadow-lg absolute top-full left-0 w-full">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center px-3 py-2 rounded-md text-base font-medium ${location.pathname === item.path ? 'bg-blue-600 text-white' : 'text-slate-600'}`}
              >
                <item.icon className="w-4 h-4 mr-3" />
                {item.name}
              </Link>
            ))}
            {isAuthenticated ? (
               <button
                onClick={() => {
                  handleSignOut();
                  setIsOpen(false);
                }}
                className="flex w-full items-center px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-3" />
                Sign Out
              </button>
            ) : (
              <Link
                to="/auth"
                onClick={() => setIsOpen(false)}
                className="flex items-center px-3 py-2 rounded-md text-base font-medium text-slate-600"
              >
                <LogIn className="w-4 h-4 mr-3" />
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  const location = useLocation();
  if (location.pathname === '/auth') return null;

  return (
    <footer className="bg-white border-t border-slate-200 py-16 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-indigo-600 p-1.5 rounded-lg"><Layout className="w-5 h-5 text-white" /></div>
              <span className="text-xl font-bold tracking-tight">iCAP</span>
            </div>
            <p className="text-slate-500 max-w-sm text-sm">A comprehensive platform presenting the Computer Science specialization at An-Najah National University.</p>
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-8">Submission Details</h3>
            <ul className="space-y-4">
              {[['Anas Ardah', 'https://github.com/Anas-AlArdah'], ['Mohammad Daghlas', 'https://github.com/mohammaddaghlas'], ['Ghaith Foqhaa', 'https://github.com/Ghaihtfouqhaa122']].map(([name, link]) => (
                <li key={name}><a href={link} target="_blank" className="text-sm text-slate-900 font-bold hover:text-indigo-600 transition-colors flex items-center gap-2">{name} <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">GitHub</span></a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-8">Quick Links</h3>
            <ul className="space-y-4 text-sm font-semibold text-slate-500">
              <li><Link to="/auth" className="hover:text-indigo-600">Authentication Portal</Link></li>
              <li>
                <a 
                  href="https://www.najah.edu/en/academic/undergraduate-programs/program/computer-science-apprenticeship-program/info-card/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-indigo-600"
                >
                  CAP Study Plan
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => (
  <Router>
    <ScrollToTop />
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/search" element={<Search />} />
          <Route path="/mentor" element={<Mentor />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/community" element={<Community />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </Router>
);

export default App;
