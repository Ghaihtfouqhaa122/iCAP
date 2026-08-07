
import React, { useState, useEffect } from 'react';
// Added missing Link import
import { Link } from 'react-router-dom';
import { 
  Bell, 
  BookOpen, 
  Users, 
  Settings, 
  Check, 
  Clock, 
  ChevronRight,
  MoreVertical,
  // Added missing Sparkles import
  Sparkles
} from 'lucide-react';
import { Notification } from '../types';

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'New Course Resource',
    message: 'Prof. Salem uploaded the Advanced ML project guidelines for the AI track.',
    time: '10 mins ago',
    read: false,
    type: 'academic'
  },
  {
    id: '2',
    title: 'Community Mention',
    message: 'Sarah Chen tagged you in a discussion about Robotics path specialization.',
    time: '2 hours ago',
    read: false,
    type: 'community'
  },
  {
    id: '3',
    title: 'System Update',
    message: 'Your profile has been successfully synchronized with the University portal.',
    time: '5 hours ago',
    read: true,
    type: 'system'
  },
  {
    id: '4',
    title: 'Registration Deadline',
    message: 'Reminder: Only 48 hours left to finalize your SE track elective courses.',
    time: '1 day ago',
    read: true,
    type: 'academic'
  }
];

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => {
      setNotifications(MOCK_NOTIFICATIONS);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const filtered = notifications.filter(n => filter === 'all' || !n.read);

  const getTypeIcon = (type: Notification['type']) => {
    switch (type) {
      case 'academic': return <BookOpen className="w-5 h-5 text-blue-500" />;
      case 'community': return <Users className="w-5 h-5 text-emerald-500" />;
      case 'system': return <Settings className="w-5 h-5 text-slate-500" />;
      default: return <Bell className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            Notifications
            {notifications.some(n => !n.read) && (
              <span className="flex h-3 w-3 rounded-full bg-orange-500 animate-pulse"></span>
            )}
          </h1>
          <p className="text-slate-500 mt-1">Stay updated with academic alerts and community activity.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white border border-slate-200 p-1 rounded-xl flex shadow-sm">
            <button 
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === 'all' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('unread')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === 'unread' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Unread
            </button>
          </div>
          <button 
            onClick={markAllRead}
            className="p-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-all group"
            title="Mark all as read"
          >
            <Check className="w-5 h-5 group-hover:text-indigo-600" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.length > 0 ? (
          filtered.map(item => (
            <div 
              key={item.id} 
              onClick={() => markAsRead(item.id)}
              className={`group bg-white border transition-all cursor-pointer p-5 rounded-3xl flex items-start gap-5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 ${
                !item.read ? 'border-indigo-100 bg-indigo-50/20' : 'border-slate-100'
              }`}
            >
              <div className={`p-3 rounded-2xl flex-shrink-0 ${
                !item.read ? 'bg-white shadow-sm ring-1 ring-indigo-50' : 'bg-slate-50'
              }`}>
                {getTypeIcon(item.type)}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`font-bold text-base ${!item.read ? 'text-slate-900' : 'text-slate-600'}`}>
                    {item.title}
                  </h3>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.time}
                  </span>
                </div>
                <p className={`text-sm leading-relaxed ${!item.read ? 'text-slate-700' : 'text-slate-400'}`}>
                  {item.message}
                </p>
              </div>

              <div className="flex flex-col justify-center h-full self-center">
                 {!item.read ? (
                   <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                 ) : (
                   <ChevronRight className="w-4 h-4 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity" />
                 )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-white border border-dashed border-slate-200 rounded-[2.5rem]">
            <div className="w-16 h-16 bg-slate-50 text-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8" />
            </div>
            <h3 className="text-slate-500 font-bold">No notifications to show</h3>
            <p className="text-slate-400 text-sm mt-1">Check back later for academic updates.</p>
          </div>
        )}
      </div>

      <div className="mt-12 p-8 bg-indigo-600 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-indigo-200">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Sparkles className="w-6 h-6 text-indigo-200" />
          </div>
          <div>
            <h4 className="font-bold text-lg">Intelligent Alerts</h4>
            <p className="text-indigo-100 text-sm">iCAP learns from your track choice to deliver relevant news.</p>
          </div>
        </div>
        <Link to="/profile" className="px-6 py-2.5 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-all text-sm">
          Update Preferences
        </Link>
      </div>
    </div>
  );
};

export default Notifications;
