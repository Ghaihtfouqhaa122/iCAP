
import React, { useState } from 'react';
import { MessageSquare, Heart, Share2, Send, Image as ImageIcon, Smile, MoreHorizontal } from 'lucide-react';
import { Post } from '../types';

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: 'Zeyad',
    content: 'Just finished the Advanced ML project! The Neural Networks module was challenging but super rewarding. Anyone else working on the robotics track?',
    timestamp: '2 hours ago',
    likes: 42,
    comments: 8
  },
  {
    id: '2',
    author: 'Momen',
    content: 'Looking for study partners for the Software Engineering final. We are focusing on Microservices and Cloud Arch. DM me if interested!',
    timestamp: '5 hours ago',
    likes: 15,
    comments: 24
  },
  {
    id: '3',
    author: 'Yanal',
    content: 'Reminder to all 3rd-year students: The specialization track selection deadline is next Friday. Make sure to consult with your academic advisor before then.',
    timestamp: '1 day ago',
    likes: 89,
    comments: 5
  }
];

const Community: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [newPostContent, setNewPostContent] = useState('');

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;
    const newPost: Post = {
      id: Date.now().toString(),
      author: 'You (Anas)',
      content: newPostContent,
      timestamp: 'Just now',
      likes: 0,
      comments: 0
    };
    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Community Feed</h1>
      <p className="text-slate-500 mb-8">Discuss, share, and grow with fellow CS students.</p>

      {/* Post Creation */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="flex gap-4">
          <img src="https://picsum.photos/seed/anas/100" className="w-12 h-12 rounded-2xl object-cover" alt="Me" />
          <textarea
            placeholder="Share an update or ask a question..."
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            className="flex-1 bg-slate-50 rounded-2xl p-4 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all border border-slate-100"
          />
        </div>
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
          <div className="flex gap-2">
            <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
              <ImageIcon className="w-5 h-5" />
            </button>
            <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
              <Smile className="w-5 h-5" />
            </button>
          </div>
          <button 
            onClick={handleCreatePost}
            disabled={!newPostContent.trim()}
            className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Post
          </button>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-6">
        {posts.map(post => (
          <div key={post.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                  {post.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{post.author}</h4>
                  <span className="text-xs text-slate-400">{post.timestamp}</span>
                </div>
              </div>
              <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-slate-600 leading-relaxed mb-6">
              {post.content}
            </p>

            <div className="flex items-center gap-6 pt-4 border-t border-slate-50">
              <button className="flex items-center gap-2 text-slate-400 hover:text-pink-500 transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm font-medium">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors">
                <MessageSquare className="w-5 h-5" />
                <span className="text-sm font-medium">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors ml-auto">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
