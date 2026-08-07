
import React, { useState, useEffect } from 'react';
import { User, Mail, BookOpen, Clock, Target, Save, CheckCircle, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { UserProfile } from '../types';

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Admin',
    email: 'admin@university.edu',
    major: 'Computer Science',
    creditHours: 85,
    track: 'AI',
    avatar: 'https://fastly.picsum.photos/id/557/100/100.jpg?hmac=sOn8TLgaoqlIzxH6r8R3kP6TwT-2k3Euj3-hkEzAQjQ',
    enrollmentYear: 2022
  });

  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('icap_profile');
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  const handleSave = () => {
    localStorage.setItem('icap_profile', JSON.stringify(profile));
    setIsEditing(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 relative">
      {showToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full flex items-center space-x-2 shadow-2xl z-50 animate-bounce">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <span>Profile updated successfully!</span>
        </div>
      )}

      <div className="bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-sm">
        <div className="h-32 bg-slate-900"></div>
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-6 flex flex-col md:flex-row md:items-end gap-6">
            <img src={profile.avatar} className="w-32 h-32 rounded-3xl border-4 border-white shadow-xl object-cover" alt="Avatar" />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-slate-900">{profile.name}</h1>
              <p className="text-slate-500 font-medium">Class of {profile.enrollmentYear + 4}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => isEditing ? handleSave() : setIsEditing(true)} className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-all flex items-center gap-2">
                {isEditing ? <Save className="w-4 h-4" /> : 'Edit Profile'}
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2"><Target className="w-5 h-5 text-blue-600" /> Academic Overview</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="block text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Hours</span>
                  <span className="text-2xl font-bold text-slate-900">{profile.creditHours} / 130</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="block text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Track</span>
                  <span className="text-2xl font-bold text-blue-600">{profile.track}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2"><User className="w-5 h-5 text-blue-600" /> Personal Details</h2>
              <div className="space-y-4">
                <input type="text" value={profile.name} disabled={!isEditing} onChange={(e) => setProfile({...profile, name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 disabled:opacity-60 transition-all" />
                <input type="email" value={profile.email} disabled={!isEditing} onChange={(e) => setProfile({...profile, email: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 disabled:opacity-60 transition-all" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
