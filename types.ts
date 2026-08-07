
export interface UserProfile {
  name: string;
  email: string;
  major: string;
  creditHours: number;
  track: 'AI' | 'SE' | 'None';
  avatar: string;
  enrollmentYear: number;
}

export interface Post {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'academic' | 'community' | 'system';
}

export interface SearchResult {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
}
