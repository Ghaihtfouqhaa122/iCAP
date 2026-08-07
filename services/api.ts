
import { SearchResult } from '../types';

/**
 * Service to simulate "Fake" and "Real" API interactions.
 * Focused on core iCAP track data.
 */

export const MOCK_COURSES: SearchResult[] = [
  { id: '1', title: 'Machine Learning Foundations', category: 'AI', description: 'Core principles of supervised and unsupervised learning.', tags: ['Python', 'Math'] },
  { id: '2', title: 'Advanced React Architecture', category: 'SE', description: 'Mastering hooks, performance, and state management.', tags: ['Frontend', 'Javascript'] },
  { id: '3', title: 'Data Structures & Algorithms', category: 'Core', description: 'Fundamental problem-solving techniques for engineers.', tags: ['CS Fundamentals'] },
  { id: '4', title: 'Neural Networks 101', category: 'AI', description: 'Deep dive into perceptrons and backpropagation.', tags: ['AI', 'DL'] },
  { id: '5', title: 'Cloud Infrastructure with AWS', category: 'SE', description: 'Deploying and scaling modern web applications.', tags: ['Cloud', 'DevOps'] },
  { id: '6', title: 'Database Systems', category: 'Core', description: 'SQL, NoSQL and transaction management systems.', tags: ['Data', 'Backend'] },
];

export const api = {
  fetchCourses: async (): Promise<SearchResult[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_COURSES), 600);
    });
  }
};
